import type { ProviderRamblaToolsPolicy } from "@getrambla/protocol/provider-config";
import type { BuiltInToolGroup } from "@getrambla/protocol/tool-groups";

import type { ResolvedDaemonToolsConfig } from "../tools-config.js";
import {
  BUILTIN_TOOL_METADATA,
  isBuiltInToolGroup,
  isToolAllowedInScope,
  type BuiltInToolName,
} from "./tools/tool-metadata.js";

interface ProviderRamblaToolSettings {
  ramblaTools?: ProviderRamblaToolsPolicy;
}

export function resolveRamblaToolPolicy(
  providerId: string,
  providerSettings: Readonly<Record<string, ProviderRamblaToolSettings>> | undefined,
): ProviderRamblaToolsPolicy | undefined {
  return providerSettings?.[providerId]?.ramblaTools;
}

export function isRamblaToolEnabled(
  policy: ProviderRamblaToolsPolicy | undefined,
  toolName: string,
): boolean {
  if (toolName === "speak") {
    return true;
  }
  if (!isRamblaToolPolicyEnabled(policy)) {
    return false;
  }
  return !policy?.disabledTools?.includes(toolName);
}

export function isRamblaToolPolicyEnabled(policy: ProviderRamblaToolsPolicy | undefined): boolean {
  return policy?.enabled !== false;
}

/**
 * Whether a catalog carries a built-in tool. Tool registration and the default system prompt both
 * ask here, so the prompt cannot name a tool group the catalog left out.
 */
export function offersBuiltinTool(
  name: BuiltInToolName,
  catalog: {
    scope: "agent" | "top-level";
    toolsConfig: ResolvedDaemonToolsConfig;
    policy: ProviderRamblaToolsPolicy | undefined;
  },
): boolean {
  const { scope, toolsConfig, policy } = catalog;
  const metadata = BUILTIN_TOOL_METADATA[name];
  if (!isToolAllowedInScope(metadata.scope, scope)) return false;
  // Voice mode delivers `speak` on its own, whether or not agent tools are enabled.
  if (scope === "agent" && !toolsConfig.enabled && metadata.group !== "voice") return false;
  if (isBuiltInToolGroup(metadata.group) && !toolsConfig.groups[metadata.group]) return false;
  return isRamblaToolEnabled(policy, name);
}

/** Whether an agent's catalog carries at least one of the group's tools. */
export function offersAnyAgentToolInGroup(
  group: BuiltInToolGroup,
  catalog: {
    toolsConfig: ResolvedDaemonToolsConfig;
    policy: ProviderRamblaToolsPolicy | undefined;
  },
): boolean {
  return (Object.keys(BUILTIN_TOOL_METADATA) as BuiltInToolName[]).some(
    (name) =>
      BUILTIN_TOOL_METADATA[name].group === group &&
      offersBuiltinTool(name, { scope: "agent", ...catalog }),
  );
}
