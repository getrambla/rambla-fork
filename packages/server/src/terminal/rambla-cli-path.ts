import { dirname, resolve as resolvePath } from "node:path";

// Where the Rambla CLI lives, for the PATH entry every terminal gets. Kept apart from terminal.ts
// so the daemon can resolve it without loading node-pty.
// Launchers that ship the CLI (@getrambla/cli, @getrambla/desktop, Nix) pass RAMBLA_CLI;
// @getrambla/server does not depend on @getrambla/cli.

export function resolveExternalProcessPath(filePath: string): string {
  return filePath.replace(/\.asar(?=[/\\]|$)/, ".asar.unpacked");
}

export function resolveRamblaCliBinDir(): string | null {
  const cliExecutable = resolveRamblaCliExecutablePath();
  return cliExecutable ? dirname(cliExecutable) : null;
}

export function resolveRamblaCliExecutablePath(): string | null {
  const configuredCli = process.env.RAMBLA_CLI?.trim();
  return configuredCli ? resolvePath(configuredCli) : null;
}
