import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import path from "node:path";
import { describe, expect, test } from "vitest";

import { resolveRamblaHome } from "./rambla-home.js";
describe("resolveRamblaHome", () => {
  test.each([
    ["unset", {}],
    ["empty", { RAMBLA_HOME: "" }],
    ["whitespace", { RAMBLA_HOME: " \t\n " }],
  ])("uses the default home when RAMBLA_HOME is %s", (_label, env) => {
    expect(resolveRamblaHome(env)).toBe(path.join(homedir(), ".rambla"));
  });

  test("resolves an explicit relative RAMBLA_HOME against the working directory", () => {
    expect(resolveRamblaHome({ RAMBLA_HOME: "." })).toBe(process.cwd());
  });

  test("resolves RAMBLA_HOME without creating it", () => {
    const parent = mkdtempSync(path.join(tmpdir(), "rambla-home-parent-"));
    const ramblaHome = path.join(parent, "home");
    try {
      expect(resolveRamblaHome({ RAMBLA_HOME: ramblaHome })).toBe(ramblaHome);
      expect(existsSync(ramblaHome)).toBe(false);
    } finally {
      rmSync(parent, { recursive: true, force: true });
    }
  });
});
