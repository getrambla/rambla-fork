import { resolveRamblaHome } from "@getrambla/server/daemon-files";
import { loginShellEnv } from "./login-shell-env.js";

/** The user's shell startup files can set `RAMBLA_HOME`, so the home is known only after them. */
export async function getRamblaHome(): Promise<string> {
  return resolveRamblaHome(await loginShellEnv.whenReady());
}
