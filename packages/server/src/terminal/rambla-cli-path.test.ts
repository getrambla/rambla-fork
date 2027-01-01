import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { resolveRamblaCliBinDir, resolveRamblaCliExecutablePath } from "./rambla-cli-path.js";

const originalRamblaCli = process.env.RAMBLA_CLI;

afterEach(() => {
  if (originalRamblaCli === undefined) {
    delete process.env.RAMBLA_CLI;
  } else {
    process.env.RAMBLA_CLI = originalRamblaCli;
  }
});

describe("rambla-cli-path", () => {
  it("resolves executable and bin dir from RAMBLA_CLI", () => {
    const cliPath = path.join(path.sep, "opt", "rambla", "bin", "rambla");
    process.env.RAMBLA_CLI = `  ${cliPath}  `;

    expect(resolveRamblaCliExecutablePath()).toBe(path.resolve(cliPath));
    expect(resolveRamblaCliBinDir()).toBe(path.dirname(path.resolve(cliPath)));
  });

  it("returns null when RAMBLA_CLI is unset or blank without resolving @getrambla/cli", () => {
    delete process.env.RAMBLA_CLI;
    expect(resolveRamblaCliExecutablePath()).toBeNull();
    expect(resolveRamblaCliBinDir()).toBeNull();

    process.env.RAMBLA_CLI = "   ";
    expect(resolveRamblaCliExecutablePath()).toBeNull();
    expect(resolveRamblaCliBinDir()).toBeNull();
  });
});
