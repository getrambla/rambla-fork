import type { McpToolIdentity, ToolCallDetail } from "../agent-types.js";
import { parseProviderModel, type ProviderModelReference } from "../provider-model.js";
import { getRamblaToolLeafName, isRamblaToolName } from "../tool-name-normalization.js";
import { getRamblaToolEntry, RAMBLA_TOOL_CATALOG, type RamblaToolName } from "./catalog.js";
import { toSummaryText } from "./summary-text.js";

export { legacyAgentNotificationToolCall } from "./agent-message.js";
export {
  buildRamblaToolDetailSections,
  type RamblaToolDetailField,
  type RamblaToolDetailSection,
} from "./detail-sections.js";
export { MAX_SUMMARY_CHARS } from "./summary-text.js";
export type { RamblaToolName };

export interface RamblaToolDisplayInput {
  toolName: string;
  mcp?: McpToolIdentity;
  detail: ToolCallDetail;
  /** Title of the agent named by the call's `agentId`, when the caller knows it. */
  targetAgentTitle?: string;
}

export interface RamblaToolDisplay {
  displayName: string;
  summary?: string;
}

export const RAMBLA_TOOL_NAMES = Object.keys(RAMBLA_TOOL_CATALOG) as readonly RamblaToolName[];

/** Returns null for tools outside the Rambla namespace. */
export function buildRamblaToolDisplay(input: RamblaToolDisplayInput): RamblaToolDisplay | null {
  // Canonical details own internal lifecycle rows such as worktree setup.
  if (input.detail.type !== "unknown") return null;
  const leafName = ramblaLeafName(input.toolName, input.mcp);
  if (!leafName) return null;
  const entry = getRamblaToolEntry(leafName);
  if (!entry) return { displayName: humanizeLeafName(leafName) };

  const toolInput = readToolInput(input.detail);
  const targetAgent = input.targetAgentTitle ?? readString(toolInput.agentId);
  const summary = formatContext(entry.context?.(toolInput, targetAgent));
  return { displayName: entry.label, ...(summary ? { summary } : {}) };
}

/** A semantic action label for summaries, sharing the tool presentation catalog. */
export function getRamblaToolActionLabel(toolName: string, mcp?: McpToolIdentity): string | null {
  const leafName = ramblaLeafName(toolName, mcp);
  if (!leafName) return null;
  return getRamblaToolEntry(leafName)?.completedLabel ?? humanizeLeafName(leafName);
}

/** The agent a Rambla call acts on, so callers can resolve its title. */
export function getRamblaToolTargetAgentId(
  toolName: string,
  detail: ToolCallDetail | undefined,
  mcp?: McpToolIdentity,
): string | null {
  if (!detail || !ramblaLeafName(toolName, mcp)) return null;
  return readString(readToolInput(detail).agentId) ?? null;
}

export interface RamblaToolAgentModel extends ProviderModelReference {
  /** The host the agent runs on. Null when it is the calling agent's own. */
  serverId: string | null;
}

/** The provider and model a call creates an agent with, so callers can resolve their names. */
export function getRamblaToolCreatedAgentModel(
  toolName: string,
  detail: ToolCallDetail | undefined,
  mcp?: McpToolIdentity,
): RamblaToolAgentModel | null {
  if (!detail || ramblaLeafName(toolName, mcp) !== "create_agent") return null;
  const toolInput = readToolInput(detail);
  const agentModel = parseProviderModel(readString(toolInput.provider) ?? "");
  return agentModel && { ...agentModel, serverId: readString(toolInput.serverId) ?? null };
}

function ramblaLeafName(toolName: string, mcp: McpToolIdentity | undefined): string | null {
  if (isRamblaToolName(toolName, mcp)) return getRamblaToolLeafName(toolName, mcp);
  if (mcp) return null;
  const normalized = toolName.trim().toLowerCase();
  return normalized.startsWith("rambla_") && !normalized.startsWith("rambla__")
    ? normalized.slice("rambla_".length)
    : null;
}

function readToolInput(detail: ToolCallDetail): Readonly<Record<string, unknown>> {
  if (detail.type !== "unknown") return {};
  const value = detail.input;
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function readString(value: unknown): string | undefined {
  return typeof value === "string" && value.length > 0 ? value : undefined;
}

function formatContext(value: unknown): string | undefined {
  if (typeof value === "string") return toSummaryText(value);
  if (typeof value === "number") return String(value);
  if (Array.isArray(value)) {
    const [first, ...rest] = value;
    const head = typeof first === "string" ? toSummaryText(first) : undefined;
    if (!head) return undefined;
    return rest.length > 0 ? `${head} +${rest.length}` : head;
  }
  return undefined;
}

function humanizeLeafName(leafName: string): string {
  const sentence = leafName
    .replace(/[._-]+/g, " ")
    .trim()
    .toLowerCase();
  return `${sentence[0]?.toUpperCase() ?? ""}${sentence.slice(1)}`;
}
