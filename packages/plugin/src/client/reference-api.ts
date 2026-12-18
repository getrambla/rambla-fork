import type {
  RamblaApi,
  RamblaAgent,
  RamblaAgentHandle,
  RamblaWorkspace,
  RamblaWorkspaceHandle,
  RamblaWorkspaceCreateOptions,
} from "@getrambla/client";
import type { RamblaTerminal, RamblaTerminalHandle } from "@getrambla/client";
import type { PluginProjectSnapshot } from "../contracts.js";
import type { AgentRef, ProjectRef, TerminalRef, WorkspaceRef } from "../refs.js";
import type { PluginSidebarViewProps } from "./contracts.js";

export interface PluginProjectHandle {
  readonly ref: ProjectRef;
  open(): void;
  createWorkspace(
    input?: Omit<RamblaWorkspaceCreateOptions, "source"> & {
      source?: RamblaWorkspaceCreateOptions["source"];
    },
  ): Promise<RamblaWorkspaceHandle>;
}
export interface PluginTerminalHandle extends RamblaTerminalHandle {
  focus(): void;
}
export interface PluginRamblaApi extends RamblaApi {
  workspaces: Omit<RamblaApi["workspaces"], "ref"> & {
    ref(workspace: string | RamblaWorkspace | WorkspaceRef): RamblaWorkspaceHandle;
  };
  agents: Omit<RamblaApi["agents"], "ref"> & {
    ref(agent: string | RamblaAgent | AgentRef): RamblaAgentHandle;
  };
  projects: RamblaApi["projects"] & { ref(project: ProjectRef): PluginProjectHandle };
  terminals: Omit<RamblaApi["terminals"], "ref"> & {
    ref(terminal: TerminalRef): PluginTerminalHandle;
    ref(terminal: string | RamblaTerminal): RamblaTerminalHandle;
  };
}

/** Host adapter; the installation retains its single API identity across every surface. */
export function createPluginReferenceApi(input: {
  rambla: RamblaApi;
  resolveHost(hostId: string): RamblaApi;
  readProject(ref: ProjectRef): PluginProjectSnapshot | null;
  navigation: PluginSidebarViewProps["navigation"];
}): PluginRamblaApi {
  const { rambla } = input;
  const workspaceRef = rambla.workspaces.ref;
  const agentRef = rambla.agents.ref;
  const terminalRef = rambla.terminals.ref;
  function refWorkspace(workspace: string | RamblaWorkspace | WorkspaceRef) {
    if (typeof workspace !== "string" && "hostId" in workspace)
      return input.resolveHost(workspace.hostId).workspaces.ref(workspace.id);
    return workspaceRef(workspace);
  }
  function refAgent(agent: string | RamblaAgent | AgentRef) {
    if (typeof agent !== "string" && "hostId" in agent)
      return input.resolveHost(agent.hostId).agents.ref(agent.id);
    return agentRef(agent);
  }
  function terminal(ref: TerminalRef): PluginTerminalHandle;
  function terminal(ref: string | RamblaTerminal): RamblaTerminalHandle;
  function terminal(ref: TerminalRef | string | RamblaTerminal): RamblaTerminalHandle {
    if (typeof ref !== "string" && "hostId" in ref) {
      const handle = input.resolveHost(ref.hostId).terminals.ref(ref.id);
      return Object.assign(handle, { focus: () => input.navigation.openTerminal(ref) });
    }
    return terminalRef(ref);
  }
  function project(ref: ProjectRef): PluginProjectHandle {
    return {
      ref,
      open: () => input.navigation.openProject(ref),
      async createWorkspace(options = {}) {
        const snapshot = input.readProject(ref);
        if (!snapshot) throw new Error("Project is no longer available");
        const source = options.source ?? { kind: "directory", path: snapshot.rootPath };
        return input.resolveHost(ref.hostId).workspaces.create({ ...options, source });
      },
    };
  }
  return Object.assign(rambla, {
    workspaces: Object.assign(rambla.workspaces, { ref: refWorkspace }),
    agents: Object.assign(rambla.agents, { ref: refAgent }),
    projects: Object.assign(rambla.projects, { ref: project }),
    terminals: Object.assign(rambla.terminals, { ref: terminal }),
  });
}
