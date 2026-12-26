import { rm } from "node:fs/promises";
import { createIsolatedTestDaemonEnv } from "../../../server/src/test-utils/isolated-daemon-env.mjs";

/** What every test daemon runs with: no relay, and speech off unless the shell turns it on. */
export const TEST_DAEMON_ENV_DEFAULTS: Record<string, string> = {
  RAMBLA_RELAY_ENABLED: "false",
  RAMBLA_LOCAL_SPEECH_AUTO_DOWNLOAD: process.env.RAMBLA_LOCAL_SPEECH_AUTO_DOWNLOAD ?? "0",
  RAMBLA_DICTATION_ENABLED: process.env.RAMBLA_DICTATION_ENABLED ?? "0",
  RAMBLA_VOICE_MODE_ENABLED: process.env.RAMBLA_VOICE_MODE_ENABLED ?? "0",
};

/** `base` without inherited daemon settings, so a child only gets what a test passes. */
export function envWithoutRambla(base: NodeJS.ProcessEnv = process.env): NodeJS.ProcessEnv {
  return Object.fromEntries(Object.entries(base).filter(([key]) => !key.startsWith("RAMBLA_")));
}

/** Environment for a daemon process that owns `ramblaHome`. */
export function isolatedDaemonEnv(input: {
  ramblaHome: string;
  listen: string;
}): NodeJS.ProcessEnv {
  return {
    ...createIsolatedTestDaemonEnv(envWithoutRambla(), input.ramblaHome),
    ...TEST_DAEMON_ENV_DEFAULTS,
    RAMBLA_HOME: input.ramblaHome,
    RAMBLA_LISTEN: input.listen,
    CI: "true",
  };
}

/**
 * Removes a daemon's home. A provider CLI probed by that daemon can still be unpacking into it
 * after the daemon exits, so a directory that refills is retried.
 */
export async function removeDaemonHome(ramblaHome: string): Promise<void> {
  await rm(ramblaHome, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
}
