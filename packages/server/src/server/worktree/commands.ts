import { basename } from "node:path";

import type { WorkspaceArchiveWarning } from "@getrambla/protocol/messages";

import { isRamblaOwnedWorktreeCwd } from "../../utils/worktree.js";
import {
  resolveWorkspaceIdAtPath,
  type ArchivedWorkspaceResult,
  type ArchiveDependencies,
  type ArchiveScope,
} from "../workspace-archive-service.js";
import {
  createWorkspaceArchive,
  formatArchiveWarningsSummary,
  type WorkspaceArchive,
} from "../workspace-archive/index.js";
import type {
  CreateRamblaWorktreeInput,
  CreateRamblaWorktreeResult,
} from "../rambla-worktree-service.js";
import { toWireError, type WireError } from "../wire-error.js";
import type { WorkspaceGitService, WorkspaceGitWorktreeInfo } from "../workspace-git-service.js";

export interface ListRamblaWorktreesCommandDependencies {
  workspaceGitService: Pick<WorkspaceGitService, "listWorktrees">;
}

export interface ListRamblaWorktreesCommandInput {
  cwd: string;
  reason?: string;
}

export async function listRamblaWorktreesCommand(
  dependencies: ListRamblaWorktreesCommandDependencies,
  input: ListRamblaWorktreesCommandInput,
): Promise<WorkspaceGitWorktreeInfo[]> {
  if (input.reason) {
    return dependencies.workspaceGitService.listWorktrees(input.cwd, { reason: input.reason });
  }
  return dependencies.workspaceGitService.listWorktrees(input.cwd);
}

type CreateRamblaWorktreeWorkflow<Result extends CreateRamblaWorktreeResult> = (
  input: CreateRamblaWorktreeInput,
) => Promise<Result>;

export interface CreateRamblaWorktreeCommandDependencies<
  Result extends CreateRamblaWorktreeResult = CreateRamblaWorktreeResult,
> {
  ramblaHome?: string;
  worktreesRoot?: string;
  createRamblaWorktreeWorkflow?: CreateRamblaWorktreeWorkflow<Result>;
}

export type CreateRamblaWorktreeCommandInput = Omit<CreateRamblaWorktreeInput, "ramblaHome"> & {
  ramblaHome?: string;
  worktreesRoot?: string;
};

export type CreateRamblaWorktreeCommandResult<Result extends CreateRamblaWorktreeResult> =
  | {
      ok: true;
      createdWorktree: Result;
    }
  | {
      ok: false;
      error: WireError;
      cause: unknown;
    };

export async function createRamblaWorktreeCommand<Result extends CreateRamblaWorktreeResult>(
  dependencies: CreateRamblaWorktreeCommandDependencies<Result>,
  input: CreateRamblaWorktreeCommandInput,
): Promise<CreateRamblaWorktreeCommandResult<Result>> {
  try {
    if (!dependencies.createRamblaWorktreeWorkflow) {
      throw new Error("Rambla worktree service is not configured");
    }

    const createdWorktree = await dependencies.createRamblaWorktreeWorkflow({
      ...input,

      ramblaHome: input.ramblaHome ?? dependencies.ramblaHome,
      worktreesRoot: input.worktreesRoot ?? dependencies.worktreesRoot,
    });
    return { ok: true, createdWorktree };
  } catch (error) {
    return {
      ok: false,
      error: toWireError(error),
      cause: error,
    };
  }
}

export interface ArchiveCommandDependencies extends Omit<
  ArchiveDependencies,
  "workspaceGitService"
> {
  workspaceGitService: Pick<
    WorkspaceGitService,
    "listWorktrees" | "invalidateWorktrees" | "scheduleRefreshForCwd"
  >;
  workspaceArchive?: WorkspaceArchive;
}

export interface ArchiveCommandInput {
  requestId: string;
  repoRoot?: string | null;
  worktreePath?: string;
  worktreeSlug?: string;
  branchName?: string;
  workspaceId?: string;
  scope?: ArchiveScope["kind"];
  force?: boolean;
  // COMPAT(workspaceArchiveWarnings): added in v0.22.0, remove after 2027-06-15 once client floor >= v0.22.0.
  skipBuiltInChecks?: boolean;
}

export type ArchiveCommandResult =
  | ({
      ok: true;
      removedAgents: string[];
    } & Pick<ArchivedWorkspaceResult, "removedDirectory" | "directoryLeftBehind">)
  | {
      ok: false;
      code: "NOT_ALLOWED";
      message: string;
      warnings?: WorkspaceArchiveWarning[];
      removedAgents: [];
    };

export async function archiveCommand(
  dependencies: ArchiveCommandDependencies,
  input: ArchiveCommandInput,
): Promise<ArchiveCommandResult> {
  const targetPath = await resolveArchiveTarget(dependencies, input);
  const scope = input.scope ?? "workspace";
  const ownership = await isRamblaOwnedWorktreeCwd(targetPath, {
    ramblaHome: dependencies.ramblaHome,
    worktreesRoot: dependencies.ramblaWorktreesBaseRoot,
  });

  const workspaceArchive = dependencies.workspaceArchive ?? createWorkspaceArchive(dependencies);

  if (scope === "worktree") {
    if (!ownership.allowed) {
      return {
        ok: false,
        code: "NOT_ALLOWED",
        message: "Worktree is not a Rambla-owned worktree",
        removedAgents: [],
      };
    }

    const result = await workspaceArchive.archive({
      scope: { kind: "worktree", targetPath },
      force: input.force,
      requestId: input.requestId,
      skipBuiltInChecks: input.skipBuiltInChecks,
    });
    if (result.status === "blocked") {
      return {
        ok: false,
        code: "NOT_ALLOWED",
        message: formatArchiveWarningsSummary(result.warnings),
        warnings: result.warnings,
        removedAgents: [],
      };
    }

    return {
      ok: true,
      removedAgents: result.archivedAgentIds,
      removedDirectory: result.removedDirectory,
      directoryLeftBehind: result.directoryLeftBehind,
    };
  }

  const workspaceId =
    input.workspaceId ?? (await resolveWorkspaceIdAtPath(dependencies, targetPath));

  if (!workspaceId) {
    dependencies.sessionLogger?.warn(
      { targetPath },
      "Could not resolve workspace for archive; skipping",
    );
    return {
      ok: true,
      removedAgents: [],
      removedDirectory: false,
    };
  }

  const result = await workspaceArchive.archive({
    scope: { kind: "workspace", workspaceId },
    force: input.force,
    requestId: input.requestId,
    skipBuiltInChecks: input.skipBuiltInChecks,
  });
  if (result.status === "blocked") {
    return {
      ok: false,
      code: "NOT_ALLOWED",
      message: formatArchiveWarningsSummary(result.warnings),
      warnings: result.warnings,
      removedAgents: [],
    };
  }

  return {
    ok: true,
    removedAgents: result.archivedAgentIds,
    removedDirectory: result.removedDirectory,
    directoryLeftBehind: result.directoryLeftBehind,
  };
}

async function resolveArchiveTarget(
  dependencies: ArchiveCommandDependencies,
  input: ArchiveCommandInput,
): Promise<string> {
  const repoRoot = input.repoRoot ?? null;
  if (input.worktreePath) {
    return input.worktreePath;
  }

  if (input.worktreeSlug) {
    if (!repoRoot) {
      throw new Error("repoRoot is required when worktreeSlug is supplied");
    }
    return resolveWorktreeSlugPath(dependencies, repoRoot, input.worktreeSlug);
  }

  if (repoRoot && input.branchName) {
    const worktrees = await dependencies.workspaceGitService.listWorktrees(repoRoot);
    const match = worktrees.find((entry) => entry.branchName === input.branchName);
    if (!match) {
      throw new Error(`Rambla worktree not found for branch ${input.branchName}`);
    }
    return match.path;
  }

  throw new Error("worktreePath, worktreeSlug, or repoRoot+branchName is required");
}

async function resolveWorktreeSlugPath(
  dependencies: ArchiveCommandDependencies,
  repoRoot: string,
  worktreeSlug: string,
): Promise<string> {
  // Worktrees can live anywhere (legacy root or wherever
  // a plugin placed them), so a slug resolves against the
  // discovered worktree list for the repo, never a guessed path.
  const worktrees = await dependencies.workspaceGitService.listWorktrees(repoRoot);
  const match = worktrees.find((entry) => basename(entry.path) === worktreeSlug);
  if (!match) {
    const found = worktrees.map((entry) => basename(entry.path));
    throw new Error(
      found.length > 0
        ? `Rambla worktree not found for slug ${worktreeSlug}: found ${found.join(", ")}`
        : `Rambla worktree not found for slug ${worktreeSlug}`,
    );
  }
  return match.path;
}
