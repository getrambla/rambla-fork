export type WorkspaceIsolation = "local" | "worktree" | "managed";

/**
 * Classifies workspace isolation consistently across daemon projections, MCP, and CLI.
 * Projectless workspaces stay `"managed"` even if `git init` turns `workspaceKind` into `"local_checkout"`.
 */
export function resolveWorkspaceIsolation(input: {
  workspaceKind: "directory" | "checkout" | "local_checkout" | "worktree";
  projectId: string | null;
  isRamblaOwnedDirectory?: boolean;
}): WorkspaceIsolation {
  if (input.workspaceKind === "worktree") return "worktree";
  if (input.isRamblaOwnedDirectory || input.projectId === null) return "managed";
  return "local";
}
