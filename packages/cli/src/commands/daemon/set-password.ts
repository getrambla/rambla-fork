import path from "node:path";
import type { Command } from "commander";
import { isCancel, password as passwordPrompt } from "@clack/prompts";
import { DaemonRpcError } from "@getrambla/client/internal/daemon-client-core";
import type { AccessPolicy } from "@getrambla/protocol/access";
import { DAEMON_PASSWORD_MAX_UTF8_BYTES, hashDaemonPassword } from "@getrambla/server/auth";
import {
  readPersistedConfig,
  savePersistedConfig,
  type PersistedConfig,
} from "@getrambla/server/configuration";
import { readDaemonInstance, resolveRamblaHome } from "@getrambla/server/daemon-control";
import { connectToDaemon, resolveDaemonPassword } from "../../utils/client.js";
import { describeWhoCanConnect } from "../access/sign-in-text.js";
import type {
  CommandError,
  CommandOptions,
  OutputOptions,
  OutputSchema,
  SingleResult,
} from "../../output/index.js";

const CONFIG_FILENAME = "config.json";

export interface SetPasswordResult {
  action: "password_set" | "password_removed";
  appliedLive: boolean;
  passwordConfigured: boolean;
  disconnectedSessionCount: number;
  configPath: string;
  restartCommand?: string;
  message: string;
}

export type PromptPassword = (message: string) => Promise<string | symbol>;

type SignInPolicy = Pick<AccessPolicy, "mode" | "relayRequiresAuth">;

export interface LivePasswordClient {
  getLastServerInfoMessage(): {
    localCredentialAuth?: boolean;
    passwordConfigured?: boolean;
    features?: { daemonPasswordManagement?: boolean; daemonAccounts?: boolean };
  } | null;
  getAccessStatus(): Promise<{ policy: SignInPolicy }>;
  setDaemonPassword(input: {
    password: string | null;
    currentPassword?: string;
  }): Promise<{ passwordConfigured: boolean; disconnectedSessionCount: number }>;
  close(): Promise<void>;
}

export interface SetPasswordOptions {
  home?: string;
  promptPassword?: PromptPassword;
}

const setPasswordResultSchema: OutputSchema<SetPasswordResult> = {
  idField: "action",
  columns: [
    { header: "STATUS", field: "action", color: () => "green" },
    { header: "CONFIG", field: "configPath" },
  ],
  renderHuman: (result, options: OutputOptions) => {
    const data = result.data as SetPasswordResult;
    if (options.format === "table") {
      const rows = [data.message];
      if (data.restartCommand && !data.appliedLive) {
        rows.push(`Run: ${data.restartCommand}`);
      }
      return rows.join("\n");
    }
    return data.message;
  },
};

function createCommandError(code: string, message: string, details?: string): CommandError {
  return { code, message, ...(details ? { details } : {}) };
}

function terminalPasswordPrompt(): PromptPassword {
  if (!process.stdin.isTTY) {
    throw createCommandError(
      "PASSWORD_TTY_REQUIRED",
      "rambla daemon set-password needs a terminal to read the password",
      "Run it in an interactive terminal, or set RAMBLA_PASSWORD in the daemon's environment instead.",
    );
  }
  return (message) => passwordPrompt({ message });
}

function validatePasswordBytes(password: string): void {
  const bytes = Buffer.byteLength(password, "utf8");
  if (bytes < 1) {
    throw createCommandError("PASSWORD_REQUIRED", "Password cannot be empty");
  }
  if (bytes > DAEMON_PASSWORD_MAX_UTF8_BYTES) {
    throw createCommandError(
      "INVALID_PASSWORD",
      `Password must be ${DAEMON_PASSWORD_MAX_UTF8_BYTES} bytes or fewer`,
    );
  }
}

async function promptForPassword(promptPassword: PromptPassword): Promise<string> {
  const first = await promptPassword("New host password");
  if (isCancel(first)) {
    throw createCommandError("PASSWORD_CANCELLED", "Password update cancelled");
  }
  if (typeof first !== "string" || first.length === 0) {
    throw createCommandError("PASSWORD_REQUIRED", "Password cannot be empty");
  }
  validatePasswordBytes(first);

  const second = await promptPassword("Confirm host password");
  if (isCancel(second)) {
    throw createCommandError("PASSWORD_CANCELLED", "Password update cancelled");
  }
  if (first !== second) {
    throw createCommandError("PASSWORD_MISMATCH", "Passwords do not match");
  }

  return first;
}

export function persistDaemonPasswordHash(ramblaHome: string, hash: string | null): string {
  const configPath = path.join(ramblaHome, CONFIG_FILENAME);
  const persisted = readPersistedConfig(ramblaHome);
  const nextDaemon: NonNullable<PersistedConfig["daemon"]> = { ...persisted.daemon };
  if (hash !== null) {
    nextDaemon.auth = { ...nextDaemon.auth, password: hash };
  } else if (nextDaemon.auth) {
    const { password: _removed, ...restAuth } = nextDaemon.auth;
    if (Object.keys(restAuth).length > 0) {
      nextDaemon.auth = restAuth;
    } else {
      delete nextDaemon.auth;
    }
  }
  const { daemon: _prevDaemon, ...restPersisted } = persisted;
  const nextConfig: PersistedConfig =
    Object.keys(nextDaemon).length > 0
      ? { ...restPersisted, daemon: nextDaemon }
      : (restPersisted as PersistedConfig);
  savePersistedConfig(ramblaHome, nextConfig);
  return configPath;
}

export async function setDaemonPasswordInConfig(
  newPassword: string | null,
  options: SetPasswordOptions & { daemonRunning?: boolean } = {},
): Promise<SetPasswordResult> {
  if (newPassword !== null) {
    validatePasswordBytes(newPassword);
  }
  const ramblaHome = resolveRamblaHome({ RAMBLA_HOME: options.home });
  const configPath = persistDaemonPasswordHash(
    ramblaHome,
    newPassword === null ? null : hashDaemonPassword(newPassword),
  );
  const restartCommand = `rambla daemon restart --home ${JSON.stringify(ramblaHome)}`;
  const isRemove = newPassword === null;
  const baseLine = isRemove
    ? `Password removed from ${configPath}`
    : `Password written to ${configPath}`;
  const message = options.daemonRunning
    ? `${baseLine}\nRestart the daemon for the change to take effect.\nRun: ${restartCommand}`
    : baseLine;

  return {
    action: isRemove ? "password_removed" : "password_set",
    appliedLive: false,
    passwordConfigured: !isRemove,
    disconnectedSessionCount: 0,
    configPath,
    restartCommand,
    message,
  };
}

function formatLiveMessage(isRemove: boolean, disconnectedSessionCount: number): string {
  const headline = isRemove ? "Host password removed." : "Host password updated.";
  if (disconnectedSessionCount === 0) {
    return headline;
  }
  const sessions = disconnectedSessionCount === 1 ? "session" : "sessions";
  return `${headline}\nDisconnected ${disconnectedSessionCount} other remote ${sessions}.`;
}

// Both readers run after the removal, so they can never stand in its way.

/** Who can connect now that the password is gone, as a sentence. */
function toRemovalNote(policy: SignInPolicy): string {
  const who = describeWhoCanConnect(policy, false);
  return `${who.charAt(0).toUpperCase()}${who.slice(1)}.`;
}

/** Null when the host cannot say. */
async function readRunningHostRemovalNote(client: LivePasswordClient): Promise<string | null> {
  // A host without accounts has no access control.
  if (client.getLastServerInfoMessage()?.features?.daemonAccounts !== true) {
    return toRemovalNote({ mode: "open", relayRequiresAuth: false });
  }
  try {
    return toRemovalNote((await client.getAccessStatus()).policy);
  } catch {
    return null;
  }
}

/** Null when the stored access control cannot be read. */
async function readStoppedHostRemovalNote(ramblaHome: string): Promise<string | null> {
  try {
    const { readOfflinePolicy } = await import("@getrambla/server/access-offline");
    return toRemovalNote(await readOfflinePolicy({ ramblaHome }));
  } catch {
    return null;
  }
}

function withNote(message: string, note: string | null): string {
  return note === null ? message : `${message}\n${note}`;
}

interface LivePasswordConnection {
  client: LivePasswordClient;
  connectedPassword?: string;
}

async function tryConnectLiveClient(
  options: CommandOptions,
): Promise<LivePasswordConnection | null> {
  if (typeof options.connectLiveClient === "function") {
    const client = await (options.connectLiveClient as () => Promise<LivePasswordClient | null>)();
    return client ? { client } : null;
  }
  const target = options.daemonTarget;
  if (target.kind === "instance") {
    const instance = await readDaemonInstance(target.home);
    if (!instance) {
      return null;
    }
    const client = await connectToDaemon({
      target,
      instance,
      timeout: 2_000,
    });
    return {
      client,
      connectedPassword:
        !instance.ownerEndpoint && instance.listen
          ? resolveDaemonPassword(instance.listen)
          : undefined,
    };
  }
  const client = await connectToDaemon({
    target,
    timeout: 2_000,
  });
  return {
    client,
    connectedPassword: resolveDaemonPassword(target.host),
  };
}

function toPasswordRpcCommandError(error: DaemonRpcError): CommandError {
  if (error.code === "managed_by_env") {
    return createCommandError(
      "PASSWORD_MANAGED_BY_ENV",
      "Host password is controlled by RAMBLA_PASSWORD",
      "Update or unset RAMBLA_PASSWORD in the host's environment and restart.",
    );
  }
  return createCommandError(
    (error.code ?? "PASSWORD_UPDATE_FAILED").toUpperCase(),
    error.userMessage || error.message,
  );
}

export async function runSetPasswordCommand(
  options: CommandOptions,
  _command: Command,
): Promise<SingleResult<SetPasswordResult>> {
  const isRemove = options.remove === true;
  const newPassword = isRemove
    ? null
    : await promptForPassword(
        typeof options.promptPassword === "function"
          ? (options.promptPassword as PromptPassword)
          : terminalPasswordPrompt(),
      );

  const home = options.daemonTarget.kind === "instance" ? options.daemonTarget.home : undefined;
  const ramblaHome = resolveRamblaHome({ RAMBLA_HOME: home });
  const configPath = path.join(ramblaHome, CONFIG_FILENAME);

  const liveConnection = await tryConnectLiveClient(options);
  if (liveConnection) {
    const { client: liveClient, connectedPassword } = liveConnection;
    try {
      const serverInfo = liveClient.getLastServerInfoMessage();
      if (serverInfo?.features?.daemonPasswordManagement === true) {
        const res = await liveClient.setDaemonPassword({
          password: newPassword,
          ...(serverInfo.localCredentialAuth !== true && connectedPassword
            ? { currentPassword: connectedPassword }
            : {}),
        });
        const removalNote = isRemove ? await readRunningHostRemovalNote(liveClient) : null;
        return {
          type: "single",
          data: {
            action: isRemove ? "password_removed" : "password_set",
            appliedLive: true,
            passwordConfigured: res.passwordConfigured,
            disconnectedSessionCount: res.disconnectedSessionCount,
            configPath,
            message: withNote(
              formatLiveMessage(isRemove, res.disconnectedSessionCount),
              removalNote,
            ),
          },
          schema: setPasswordResultSchema,
        };
      }
      if (options.daemonTarget.kind === "endpoint") {
        throw createCommandError(
          "DAEMON_UPDATE_REQUIRED",
          "Remote daemon does not support live password updates",
          "Update the remote daemon or run rambla daemon set-password directly on that host.",
        );
      }
      // Older running daemon does not support live password management; write config.json and advise restart.
      const fallback = await setDaemonPasswordInConfig(newPassword, {
        home,
        daemonRunning: true,
      });
      const fallbackNote = isRemove ? await readRunningHostRemovalNote(liveClient) : null;
      return {
        type: "single",
        data: { ...fallback, message: withNote(fallback.message, fallbackNote) },
        schema: setPasswordResultSchema,
      };
    } catch (error) {
      if (error instanceof DaemonRpcError) {
        throw toPasswordRpcCommandError(error);
      }
      throw error;
    } finally {
      await liveClient.close().catch(() => undefined);
    }
  }

  const result = await setDaemonPasswordInConfig(newPassword, { home, daemonRunning: false });
  const removalNote = isRemove ? await readStoppedHostRemovalNote(ramblaHome) : null;
  return {
    type: "single",
    data: { ...result, message: withNote(result.message, removalNote) },
    schema: setPasswordResultSchema,
  };
}
