import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve as resolvePath } from "node:path";

// Where the Rambla CLI lives, for the PATH entry and RAMBLA_HOOK_CLI every terminal gets. Kept
// apart from terminal.ts so the daemon can resolve it without loading node-pty.

const require = createRequire(import.meta.url);
const RAMBLA_CLI_BIN_ENTRY = "@getrambla/cli/bin/rambla";

export function resolveExternalProcessPath(filePath: string): string {
  return filePath.replace(/\.asar(?=[/\\]|$)/, ".asar.unpacked");
}

export function resolveRamblaCliBinDir(): string | null {
  const cliExecutable = resolveRamblaCliExecutablePath();
  return cliExecutable ? dirname(cliExecutable) : null;
}

export function resolveRamblaCliExecutablePath(): string | null {
  const configuredCli = process.env.RAMBLA_CLI?.trim();
  if (configuredCli) {
    return resolvePath(configuredCli);
  }

  const cliEntrypoint = resolveRamblaCliBinEntrypoint();
  if (!cliEntrypoint) {
    return null;
  }

  const externalCliEntrypoint = resolveExternalProcessPath(cliEntrypoint);
  const npmBinDir = findNpmBinDir(dirname(externalCliEntrypoint));
  if (npmBinDir) {
    const shim = resolveRamblaCliShim(npmBinDir);
    if (shim) {
      return shim;
    }
  }

  return externalCliEntrypoint;
}

function resolveRamblaCliBinEntrypoint(): string | null {
  try {
    return require.resolve(RAMBLA_CLI_BIN_ENTRY);
  } catch {
    return null;
  }
}

function findNpmBinDir(startPath: string): string | null {
  let current = startPath;
  while (true) {
    const candidate = join(current, "node_modules", ".bin");
    if (hasRamblaCliShim(candidate)) {
      return candidate;
    }

    const parent = dirname(current);
    if (parent === current) {
      return null;
    }
    current = parent;
  }
}

function hasRamblaCliShim(binDir: string): boolean {
  return resolveRamblaCliShim(binDir) !== null;
}

function resolveRamblaCliShim(binDir: string): string | null {
  for (const name of ramblaCliShimNames()) {
    const candidate = join(binDir, name);
    if (existsSync(candidate)) {
      return candidate;
    }
  }
  return null;
}

function ramblaCliShimNames(): string[] {
  return process.platform === "win32" ? ["rambla.cmd", "rambla.exe", "rambla"] : ["rambla"];
}
