import type { z } from "zod";
import type { BuiltInToolGroup, DaemonPermission } from "@getrambla/protocol/messages";
import type { ProviderRamblaToolsPolicy } from "@getrambla/protocol/provider-config";

export type RamblaToolGroup = BuiltInToolGroup | "voice" | "plugin";
export type RamblaToolScope = "agent" | "top-level" | "both";

export class RamblaToolInputError extends Error {
  readonly status = 400;

  constructor(
    message: string,
    readonly issues?: z.ZodError["issues"],
  ) {
    super(message);
    this.name = "RamblaToolInputError";
  }
}

export interface RamblaToolExecutionContext {
  signal?: AbortSignal;
  sendUpdate?: (update: RamblaToolResult) => void;
  /** Tells the caller the tool is still working. Absent when the caller did not ask for progress. */
  notifyProgress?: () => void;
}

export interface RamblaToolResult {
  content: Array<{ type: string; text?: string; [key: string]: unknown }>;
  structuredContent?: unknown;
  isError?: boolean;
}

export type RamblaToolOutputSchema = z.ZodRawShape | z.ZodType<Record<string, unknown>>;

export interface RamblaToolInlineImageOutput {
  /** Schema advertised to hosts whose script runtime reads only structuredContent. */
  outputSchema: RamblaToolOutputSchema;
  /** Returns structuredContent with image content block(s) projected; cannot alter content or isError. */
  projectStructuredContent(input: {
    readonly content: ReadonlyArray<RamblaToolResult["content"][number]>;
    readonly structuredContent: unknown;
  }): unknown;
}

export interface RamblaToolConfig {
  title?: string;
  description?: string;
  inputSchema?: z.ZodRawShape | z.ZodType;
  outputSchema?: RamblaToolOutputSchema;
  inlineImageOutput?: RamblaToolInlineImageOutput;
}

export interface RamblaToolDefinition extends RamblaToolConfig {
  name: string;
  description: string;
  group: RamblaToolGroup;
  scope: RamblaToolScope;
  permission: DaemonPermission;
  handler: (input: unknown, context: RamblaToolExecutionContext) => Promise<RamblaToolResult>;
}

export interface RamblaToolCatalog {
  tools: ReadonlyMap<string, RamblaToolDefinition>;
  getTool(name: string): RamblaToolDefinition | undefined;
  executeTool(
    name: string,
    input: unknown,
    context?: RamblaToolExecutionContext,
  ): Promise<RamblaToolResult>;
}

export interface RamblaToolRuntimeContext {
  callerAgentId?: string;
  ramblaToolPolicy?: ProviderRamblaToolsPolicy;
  enableVoiceTools?: boolean;
  voiceOnly?: boolean;
}

export type RamblaToolCatalogFactory = (
  context: RamblaToolRuntimeContext,
) => RamblaToolCatalog | Promise<RamblaToolCatalog>;
