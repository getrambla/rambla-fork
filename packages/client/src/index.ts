export type { TerminalReplayEvent, TerminalStreamEvent } from "./terminal-stream-router.js";
import type { AgentAddress } from "@getrambla/protocol/addresses";
import { parentAddressLabels } from "@getrambla/protocol/agent-labels";
export type { AgentAddress } from "@getrambla/protocol/addresses";
import { createHostActions, type RamblaHostActions } from "./hosts/index.js";
import { requireHostFeature } from "./host-features/index.js";
import {
  assignWorkspaceLabel,
  createWorkspaceLabelActions,
  type RamblaWorkspaceLabelActions,
  type RamblaWorkspaceLabelColor,
} from "./workspace-labels/index.js";
import {
  inspectWorkspaceRecovery,
  listArchivedWorkspaces,
  restoreWorkspace,
  type RamblaWorkspaceArchivedListOptions,
  type RamblaWorkspaceArchivedListResult,
  type RamblaWorkspaceRecoveryState,
} from "./workspace-recovery/index.js";
import {
  createWorkspaceScriptsHandle,
  type RamblaWorkspaceScriptsHandle,
} from "./workspace-scripts/index.js";
export type {
  RamblaWorkspaceLabel,
  RamblaWorkspaceLabelActions,
  RamblaWorkspaceLabelColor,
  RamblaWorkspaceLabelsSubscription,
  RamblaWorkspaceLabelUpdate,
} from "./workspace-labels/index.js";
export type {
  RamblaArchivedWorkspace,
  RamblaWorkspaceArchivedListOptions,
  RamblaWorkspaceArchivedListResult,
  RamblaWorkspaceRecoveryState,
} from "./workspace-recovery/index.js";
export type {
  RamblaWorkspaceScript,
  RamblaWorkspaceScriptsHandle,
} from "./workspace-scripts/index.js";
import {
  subscribeAgentAttention,
  type RamblaAgentAttentionEvent,
  type RamblaAgentAttentionSubscription,
} from "./agent-attention/index.js";
export type {
  RamblaAgentAttentionEvent,
  RamblaAgentAttentionSubscription,
} from "./agent-attention/index.js";
import {
  importAgentSession,
  listRecentProviderSessions,
  type RamblaAgentImportOptions,
  type RamblaRecentProviderSessionsOptions,
  type RamblaRecentProviderSessionsResult,
} from "./agent-import/index.js";
export type {
  RamblaAgentImportOptions,
  RamblaRecentProviderSession,
  RamblaRecentProviderSessionsOptions,
  RamblaRecentProviderSessionsResult,
} from "./agent-import/index.js";
import { createProjectActions, type RamblaProjectActions } from "./projects/index.js";
export type {
  RamblaProject,
  RamblaProjectActions,
  RamblaProjectListOptions,
  RamblaProjectListResult,
  RamblaProjectRemoveBlockedWorkspace,
  RamblaProjectRemoveOptions,
  RamblaProjectRemoveResult,
  RamblaProjectUpdate,
  RamblaProjectUpdateHandler,
} from "./projects/index.js";
import { createUsageActions, type RamblaUsageActions } from "./usage/index.js";
export type {
  RamblaUsageActions,
  RamblaUsageListOptions,
  RamblaUsageReportEntry,
} from "./usage/index.js";
import { parseProviderModel } from "./provider-model/index.js";
import { createScheduleActions, type RamblaScheduleActions } from "./schedules/index.js";
export type {
  RamblaSchedule,
  RamblaScheduleActions,
  RamblaScheduleCadence,
  RamblaScheduleCreateOptions,
  RamblaScheduleRun,
  RamblaScheduleSummary,
  RamblaScheduleTarget,
  RamblaScheduleUpdateOptions,
} from "./schedules/index.js";
import {
  createProviderSubagentsHandle,
  type RamblaAgentProviderSubagentsHandle,
} from "./provider-subagents/index.js";
export type {
  RamblaAgentProviderSubagentsHandle,
  RamblaProviderSubagent,
  RamblaProviderSubagentArchiveOptions,
  RamblaProviderSubagentArchiveResult,
  RamblaProviderSubagentEvent,
  RamblaProviderSubagentListOptions,
  RamblaProviderSubagentListResult,
  RamblaProviderSubagentsSubscription,
  RamblaProviderSubagentTimelineOptions,
  RamblaProviderSubagentTimelineResult,
} from "./provider-subagents/index.js";
export type { RamblaHostActions } from "./hosts/index.js";
export type { HostAdd, HostUpdate, HostSummary, HostDirectory } from "@getrambla/protocol/hosts";
import type {
  DaemonClientsSnapshot,
  DaemonSessionSummary,
  DaemonSessionTransport,
  HelloClientInfo,
  HelloClientPlatform,
  WSClientType,
} from "@getrambla/protocol/daemon-clients";
export type {
  DaemonClientsSnapshot,
  DaemonSessionSummary,
  DaemonSessionTransport,
  HelloClientInfo,
  HelloClientPlatform,
  WSClientType,
};
import {
  closable,
  observationResource,
  type Own,
  type OwnedResource,
  type OwnedSubscription,
} from "./connection/index.js";
import { subscribeTimeline } from "./timeline-subscription/index.js";
import {
  fetchAllAgentTimeline,
  iterateAgentTimelinePages,
  type RamblaAgentTimelineFetchAllOptions,
  type RamblaAgentTimelineFetchAllResult,
  type RamblaAgentTimelinePagesOptions,
} from "./timeline-paging/index.js";
export type {
  RamblaAgentTimelineFetchAllOptions,
  RamblaAgentTimelineFetchAllResult,
  RamblaAgentTimelinePagesOptions,
};
export type { OwnedSubscription, SubscriptionObserver } from "./connection/index.js";
import type { DaemonClientConfig } from "./daemon-client.js";
export type { FrameCodec } from "@getrambla/protocol/frame-transport";
import type {
  AgentPermissionResponse,
  AgentProviderNotice,
  JsonValue,
} from "@getrambla/protocol/agent-types";
import type {
  ActiveTurnBehavior,
  AgentSnapshotPayload,
  CreationSnapshot,
  CreateAgentRequestMessage,
  FetchWorkspacesRequestMessage,
  FetchWorkspacesResponseMessage,
  GetProvidersSnapshotResponseMessage,
  ListAvailableProvidersResponse,
  ListCommandsResponse,
  ListProviderFeaturesRequestMessage,
  ListProviderFeaturesResponseMessage,
  ProviderControlsListRequestMessage,
  ProviderControlsListResponseMessage,
  ListProviderModelsResponseMessage,
  ListProviderModesResponseMessage,
  MutableDaemonConfig,
  MutableDaemonConfigPatch,
  ProviderDiagnosticResponseMessage,
  ProviderUsageListResponseMessage,
  ProjectPlacementPayload,
  RefreshProvidersSnapshotResponseMessage,
  SessionOutboundMessage,
  WorkspaceDescriptorPayload,
  WorkspaceArchiveWarning,
  WorkspaceCreateRequest,
} from "@getrambla/protocol/messages";
import type { DaemonPermission } from "@getrambla/protocol/daemon-permissions";
export type { DaemonPermission } from "@getrambla/protocol/daemon-permissions";
import type {
  AccessAccountEntry,
  AccessAccountSummary,
  AccessAccountUpsertExternalInput,
  AccessInvitationRequest,
  AccessInvitationSummary,
  AccessMode,
  AccessPolicy,
  SessionScope,
} from "@getrambla/protocol/access";
import {
  AgentProviderSwitchError,
  attachAccessAccountsListener,
  DaemonClient,
  SDK_CLIENT_CAPABILITIES,
  type AccessAccountsSnapshot,
  type AccessSessionEvictTarget,
  type CreateAgentRequestOptions,
} from "./daemon-client.js";
import { toRequestOptions, type RamblaRequestOptions } from "./request-options/index.js";
export type { RamblaRequestOptions };
export {
  AgentProviderSwitchError,
  DaemonRpcError,
  DictationStreamError,
  HostFeatureUnsupportedError,
  buildDeviceAuthTranscript,
  createMemoryDeviceKeyStore,
  DEVICE_AUTH_TRANSCRIPT_PREFIX,
  deriveEd25519PublicKeyB64,
  generateDeviceKeypair,
  parseDeviceKeypairJson,
  serializeDeviceKeypairJson,
  signDeviceAuthChallenge,
  type AccessAccountsSnapshot,
  type AccessSessionEvictTarget,
  type DeviceKeypair,
  type DeviceKeyStore,
  type DictationStreamErrorOptions,
  type PerDaemonDeviceKeys,
  type SetRelayConfigInput,
  type SetRelayConfigResult,
  type StartDictationStreamOptions,
} from "./daemon-client.js";
export type { DaemonRelayStatus } from "@getrambla/protocol/messages";
export type {
  AccessAccountAvatarGetResponse,
  AccessAccountAvatarSetResponse,
  AccessAccountEntry,
  AccessAccountRevokeResponse,
  AccessAccountSummary,
  AccessAccountUpdateResponse,
  AccessAccountUpsertExternalInput,
  AccessAccountUpsertExternalResponse,
  AccessAvatarPayload,
  AccessAvatarSource,
  AccessCredentialRevokeResponse,
  AccessCredentialSummary,
  AccessInvitationCreateResponse,
  AccessInvitationListResponse,
  AccessInvitationRequest,
  AccessInvitationRevokeResponse,
  AccessInvitationSummary,
  AccessInvitationTargetKind,
  AccessMode,
  AccessPolicy,
  AccessPolicySetResponse,
  AccessSessionEvictResponse,
  AccessSessionSetScopeResponse,
  AccessStatusGetResponse,
  SessionScope,
} from "@getrambla/protocol/access";
export {
  AgentQueueCollection,
  ARCHIVE_HEAD_LIMIT,
  ArchivedAgentHead,
  ArchivedWorkspaceHead,
  LiveHeartbeatCollection,
} from "@getrambla/protocol/sync/resources";
export type {
  SyncCollectionDescriptor,
  SyncCursor,
  SyncPageRequest,
  SyncResponseMeta,
  SyncStreamDescriptor,
  SyncUpdatePayload,
} from "@getrambla/protocol/sync/descriptor";
export {
  type CollectionReducer,
  type CollectionState,
  createCollectionReducer,
  decodePersistedSyncState,
  encodePersistedSyncState,
  formatSyncPartitionKey,
  parseSyncPartitionKey,
  type PersistedSyncState,
  type SyncBackoff,
  type SyncOptimisticHandle,
  type SyncOptimisticOverlay,
  type SyncPersistence,
  type SyncReducer,
  type SyncRequestOptions,
  SyncRpcError,
  type SyncSnapshot,
  type SyncStatus,
  type SyncStore,
  type SyncStoreOptions,
  type SyncStreamStoreOptions,
} from "./sync/index.js";
import {
  createTerminalActions,
  type RamblaTerminalActions,
  type RamblaWorkspaceTerminalActions,
} from "./terminals/index.js";
export type {
  RamblaTerminal,
  RamblaTerminalActions,
  RamblaTerminalHandle,
  RamblaTerminalCreateOptions,
  RamblaTerminalListOptions,
  RamblaTerminalListResult,
  RamblaTerminalCaptureOptions,
  RamblaTerminalCaptureResult,
  RamblaWorkspaceTerminalActions,
  RamblaTerminalStreamEvent,
  RamblaTerminalSubscribeOptions,
  RamblaTerminalSubscription,
} from "./terminals/index.js";
import type { PluginTimelineItem } from "@getrambla/protocol/agent-types";
import type {
  AgentBackgroundWorkItem,
  AgentProviderSwitchTarget,
  AgentQueueItem,
  AgentQueueListResult,
  AgentQueuePromoteResult,
  AgentQueueWithdrawResult,
  FetchAgentsEntry,
  FetchAgentsOptions,
  FetchAgentsPageInfo,
  AgentForkContextPayload,
  FetchAgentTimelineCursor,
  FetchAgentTimelineDirection,
  FetchAgentTimelineOptions,
  FetchAgentTimelinePayload,
  FetchAgentTimelineProjection,
  SendMessageOptions,
  WaitForFinishResult,
} from "./daemon-client.js";

/**
 * Coding turns routinely run for minutes, so the handle waits far longer than
 * the transport's own conservative default.
 */
const DEFAULT_WAIT_FOR_FINISH_MS = 10 * 60_000;

export type ConnectionState =
  | { status: "idle" }
  | { status: "connecting"; attempt: number }
  | { status: "connected" }
  | { status: "disconnected"; reason?: string }
  | { status: "disposed" };

export interface RamblaLogger {
  debug(obj: object, msg?: string): void;
  info(obj: object, msg?: string): void;
  warn(obj: object, msg?: string): void;
  error(obj: object, msg?: string): void;
}

export interface RamblaClientConfig {
  capabilities?: DaemonClientConfig["capabilities"];
  frameCodecs?: DaemonClientConfig["frameCodecs"];
  url: string;
  clientId?: string;
  appVersion?: string;
  runtimeGeneration?: number | null;
  password?: string;
  deviceKeyStore?: DaemonClientConfig["deviceKeyStore"];
  deviceLabel?: DaemonClientConfig["deviceLabel"];
  invite?: DaemonClientConfig["invite"];
  onInviteConsumed?: DaemonClientConfig["onInviteConsumed"];
  serverId?: DaemonClientConfig["serverId"];
  pinnedDaemonPublicKeyB64?: DaemonClientConfig["pinnedDaemonPublicKeyB64"];
  authHeader?: string;
  suppressSendErrors?: boolean;
  logger?: RamblaLogger;
  connectTimeoutMs?: number;
  e2ee?: {
    enabled?: boolean;
    daemonPublicKeyB64?: string;
  };
  reconnect?: {
    enabled?: boolean;
    baseDelayMs?: number;
    maxDelayMs?: number;
  };
  runtimeMetricsIntervalMs?: number;
  runtimeMetricsWindowMs?: number;
}

export type RamblaWorkspace = WorkspaceDescriptorPayload;
export type RamblaAgent = AgentSnapshotPayload;
export type RamblaAgentListOptions = FetchAgentsOptions;
export interface RamblaAgentListResult {
  subscription?: OwnedSubscription<RamblaAgentListResult>;
  requestId: string;
  subscriptionId?: string | null;
  entries: FetchAgentsEntry[];
  pageInfo: FetchAgentsPageInfo;
}
export type RamblaWorkspaceListOptions = Omit<
  FetchWorkspacesRequestMessage,
  "type" | "requestId"
> & {
  requestId?: string;
};

export interface RamblaWorkspaceListResult {
  subscription?: OwnedSubscription<RamblaWorkspaceListResult>;
  requestId: string;
  subscriptionId?: string | null;
  entries: RamblaWorkspace[];
  pageInfo: FetchWorkspacesResponseMessage["payload"]["pageInfo"];
}

export interface RamblaWorkspaceOpenOptions {
  cwd: string;
  requestId?: string;
}

export type RamblaWorkspaceCreateOptions = Omit<
  WorkspaceCreateRequest,
  "type" | "requestId" | "agent" | "subscribe"
> & {
  requestId?: string;
  agent?: Omit<
    RamblaAgentCreateOptions,
    "worktree" | "git" | "onEvent" | "idempotencyKey" | "requestId"
  >;
  onEvent?: (snapshot: CreationSnapshot) => void;
};

/** What archiving would destroy or interrupt. `plugin` is set when a plugin reported it. */
export type RamblaArchiveWarning = WorkspaceArchiveWarning;

export interface RamblaWorkspaceArchiveOptions {
  /** Archive even when Rambla or a plugin warns. Plugin checks do not run. */
  force?: boolean;
  requestId?: string;
}

export interface RamblaWorkspaceArchiveResult {
  requestId: string;
  workspaceId: string;
  /** Null when the archive did not happen; `warnings` then says why when it was blocked. */
  archivedAt: string | null;
  error: string | null;
  /** Present when warnings blocked the archive. Nothing was changed; pass `force` to proceed. */
  warnings?: RamblaArchiveWarning[];
}

export type RamblaWorkspaceUpdate = Extract<
  SessionOutboundMessage,
  { type: "workspace_update" }
>["payload"];

export type RamblaWorkspaceUpdateHandler = (update: RamblaWorkspaceUpdate) => void;

export interface RamblaWorkspaceHandle {
  readonly id: string;
  readonly projectId: string | null;
  readonly directory: string | null;
  readonly name: string | null;
  readonly status: RamblaWorkspace["status"] | null;
  /** Data plugins stored on the workspace. Rambla never reads a key. */
  readonly metadata: NonNullable<RamblaWorkspace["metadata"]> | null;
  readonly agents: {
    create(options: RamblaWorkspaceAgentCreateOptions): Promise<RamblaAgentHandle>;
  };
  readonly terminals: RamblaWorkspaceTerminalActions;
  /** Scripts and services from the workspace's `rambla.json`. */
  readonly scripts: RamblaWorkspaceScriptsHandle;
  current(): RamblaWorkspace | null;
  refresh(options?: { requestId?: string }): Promise<RamblaWorkspace | null>;
  setTitle(title: string | null, requestId?: string): Promise<{ title: string | null }>;
  /** Top-level keys replace; `null` removes the key. Needs a host with `entityMetadata`. */
  setMetadata(patch: Record<string, JsonValue>): Promise<void>;
  setPinned(pinned: boolean): Promise<{ pinnedAt: string | null }>;
  /** `color` applies only when the label is new; an existing label keeps its own. */
  setLabel(
    name: string,
    options: { assigned: boolean; color?: RamblaWorkspaceLabelColor },
  ): Promise<{ labels: string[] }>;
  /** Clears the attention state of the workspace's agents. */
  clearAttention(options?: RamblaRequestOptions): Promise<void>;
  markUnread(options?: RamblaRequestOptions): Promise<void>;
  /** Says whether this archived workspace can be restored. */
  inspectRecovery(options?: RamblaRequestOptions): Promise<RamblaWorkspaceRecoveryState>;
  /** Brings an archived workspace back. Waits without a deadline unless `timeoutMs` is set. */
  restore(options?: RamblaRequestOptions): Promise<void>;
  setBaseBranch(options: {
    baseRef: string;
    requestId?: string;
  }): Promise<{ baseRef: string | null }>;
  archive(options?: RamblaWorkspaceArchiveOptions): Promise<RamblaWorkspaceArchiveResult>;
  // COMPAT(workspaceArchiveWarnings): added in v0.22.0, remove after 2027-06-15.
  /** @deprecated Pass `{ requestId }` instead. */
  archive(requestId: string | undefined): Promise<RamblaWorkspaceArchiveResult>;
  /**
   * Subscribes to already-emitted daemon workspace_update events for this id.
   * This returns a local unsubscribe function; it does not own app cache state or
   * send a daemon unsubscribe RPC. Call `workspaces.list({ subscribe: {} })` when
   * the daemon should start streaming workspace directory updates.
   */
  subscribe(handler: (update: RamblaWorkspaceUpdate) => void): () => void;
}

export interface RamblaWorkspaceActions {
  /** The host's catalog of workspace labels. */
  readonly labels: RamblaWorkspaceLabelActions;
  listArchived(
    options?: RamblaWorkspaceArchivedListOptions,
  ): Promise<RamblaWorkspaceArchivedListResult>;
  list(options: RamblaWorkspaceListOptions & { subscribe: {} }): Promise<
    RamblaWorkspaceListResult & {
      subscriptionId: string;
      subscription: OwnedSubscription<RamblaWorkspaceListResult>;
    }
  >;
  list(options?: RamblaWorkspaceListOptions): Promise<RamblaWorkspaceListResult>;
  ref(workspace: string | RamblaWorkspace): RamblaWorkspaceHandle;
  open(
    input: string | RamblaWorkspaceOpenOptions,
    requestId?: string,
  ): Promise<RamblaWorkspaceHandle>;
  create(options: RamblaWorkspaceCreateOptions): Promise<RamblaWorkspaceHandle>;
  archive(
    workspace: string | RamblaWorkspaceHandle,
    options?: RamblaWorkspaceArchiveOptions,
  ): Promise<RamblaWorkspaceArchiveResult>;
  // COMPAT(workspaceArchiveWarnings): added in v0.22.0, remove after 2027-06-15.
  /** @deprecated Pass `{ requestId }` instead. */
  archive(
    workspace: string | RamblaWorkspaceHandle,
    requestId: string | undefined,
  ): Promise<RamblaWorkspaceArchiveResult>;
  /**
   * Local event subscription over the low-level driver's workspace_update stream.
   * The returned function only removes this SDK listener.
   */
  subscribe(handler: RamblaWorkspaceUpdateHandler): () => void;
}

type RamblaAgentSessionConfig = CreateAgentRequestMessage["config"];
export type RamblaAgentProvider = RamblaAgentSessionConfig["provider"];

export type RamblaProviderFeatureValues = Record<string, unknown>;

export interface RamblaAgentConfig {
  /** Provider and model in `provider/model` format. */
  provider: string;
  modeId?: RamblaAgentSessionConfig["modeId"];
  thinkingOptionId?: RamblaAgentSessionConfig["thinkingOptionId"];
  /** @deprecated Put these in `options`; they are folded into it on send. */
  featureValues?: RamblaProviderFeatureValues;
  /**
   * JSON-safe provider settings, validated by the selected provider. They include the settings the
   * provider offers a composer control for, such as `service_tier` or `fast_mode`.
   */
  options?: RamblaAgentSessionConfig["providerOptions"];
  systemPrompt?: RamblaAgentSessionConfig["systemPrompt"];
  toolPolicy?: RamblaAgentSessionConfig["toolPolicy"];
  mcpServers?: RamblaAgentSessionConfig["mcpServers"];
}

export interface RamblaAgentCreateOptions {
  idempotencyKey?: string;
  agentId?: string;
  onEvent?: (snapshot: CreationSnapshot) => void;
  config: RamblaAgentConfig;
  cwd: string;
  parent?: string | AgentAddress | RamblaAgentHandle;
  title?: RamblaAgentSessionConfig["title"];
  env?: CreateAgentRequestMessage["env"];
  prompt?: string;
  clientMessageId?: string;
  outputSchema?: Record<string, unknown>;
  images?: CreateAgentRequestMessage["images"];
  attachments?: CreateAgentRequestMessage["attachments"];
  git?: CreateAgentRequestMessage["git"];
  worktree?: CreateAgentRequestMessage["worktree"];
  autoArchive?: CreateAgentRequestMessage["autoArchive"];
  /**
   * Creates a background agent: hidden from default lists, tabs, the parent's subagent track
   * and notifications, and still addressable by id. A workspace this call creates is
   * background too. With a parent and no value, the parent's own background applies.
   */
  background?: CreateAgentRequestMessage["background"];
  requestId?: string;
  labels?: Record<string, string>;
  /** Data plugins store on the agent: JSON values under keys such as `"linear.issue"`. */
  metadata?: CreateAgentRequestMessage["metadata"];
}

export type RamblaWorkspaceAgentCreateOptions = Omit<RamblaAgentCreateOptions, "cwd">;

export interface RamblaAgentRefetchResult {
  agent: RamblaAgent;
  project: ProjectPlacementPayload | null;
}

export interface RamblaAgentTimelineRefetchOptions {
  direction?: FetchAgentTimelineDirection;
  cursor?: FetchAgentTimelineCursor;
  /**
   * Maximum projected entries to return, capped at the host's page budget (200 rows / 512 KiB).
   * Omitted or `0` returns one default bounded page.
   */
  limit?: number;
  projection?: FetchAgentTimelineProjection;
  /**
   * Extends `tail` and `before` pages back toward the start of the oldest turn reached while
   * staying within the host's page budget. A large turn can span multiple pages; while `hasOlder`
   * is true, follow `startCursor` with `before` requests or use `pages()`.
   */
  wholeTurns?: boolean;
  requestId?: string;
  /** How long to wait for the host to answer. */
  timeoutMs?: number;
  /** Cancels the request if aborted before the host answers. */
  signal?: AbortSignal;
}

export interface RamblaAgentTimelineSearchOptions extends RamblaRequestOptions {
  /** `nextCursor` of the previous page. Omit for the first page. */
  cursor?: number;
}

export interface RamblaAgentTimelineSearchLocation {
  /** Timeline position of the matching message. */
  readonly seq: number;
  readonly role: "user" | "assistant";
  /** Estimated number of matches in the message. Absent on hosts older than v0.9.0. */
  readonly count?: number;
}

export interface RamblaAgentTimelineSearchResult {
  /** Timeline epoch the `seq` values belong to. */
  readonly epoch: string;
  readonly locations: readonly RamblaAgentTimelineSearchLocation[];
  /** `null` on the last page. */
  readonly nextCursor: number | null;
}

export interface RamblaAgentTimelinePrompt {
  readonly seq: number;
  readonly timestamp: string;
  readonly preview: string;
}

export interface RamblaAgentTimelinePromptsResult {
  /** Timeline epoch the `seq` values belong to. */
  readonly epoch: string;
  readonly prompts: readonly RamblaAgentTimelinePrompt[];
}

/** The provider and settings a chat moves to. Settings you leave out use the provider default. */
export interface RamblaAgentProviderSwitchTarget {
  provider: RamblaAgentProvider;
  /** Model ID. `null` or omitted uses the provider default. */
  model?: string | null;
  modeId?: string | null;
  thinkingOptionId?: string | null;
  /** Provider options for the new session. */
  options?: Record<string, unknown>;
}

export interface RamblaAgentSendOptions extends Omit<SendMessageOptions, "providerSwitch"> {
  /**
   * Switches the chat to this provider when the message leaves the queue, then runs the message
   * there. Requires `activeTurnBehavior: "queue"`. Set the mode with `modeId`, not `sessionMode`.
   */
  providerSwitch?: RamblaAgentProviderSwitchTarget;
}

export interface RamblaAgentRunOptions extends RamblaAgentSendOptions {
  timeoutMs?: number;
}

export type RamblaAgentRunResult = WaitForFinishResult;
export type RamblaAgentPermissionResponse = AgentPermissionResponse;

export interface RamblaAgentRespondToPermissionOptions {
  requestId: string;
  response: RamblaAgentPermissionResponse;
  /** Resolve once the host confirms the response instead of once it is sent. */
  wait?: boolean;
  /** How long to wait for that confirmation when `wait` is true. Defaults to 15 seconds. */
  timeoutMs?: number;
}

export interface RamblaAgentUpdatePatch {
  /** New title. A blank title is ignored. */
  title?: string;
  /** Labels merged onto the agent; keys you leave out are kept. */
  labels?: Record<string, string>;
}

export interface RamblaAgentConfigPatch {
  /** Model ID, or `null` to return to the provider default. */
  model?: string | null;
  modeId?: string;
  /** Thinking option ID, or `null` to return to the provider default. */
  thinkingOptionId?: string | null;
  /** Provider options: top-level keys replace, `null` removes the key. */
  options?: Record<string, unknown>;
}

export interface RamblaAgentApplyConfigOptions extends RamblaRequestOptions {
  /** Reject the change if the agent no longer runs on this provider. */
  expectedProvider?: RamblaAgentProvider;
}

export type RamblaAgentProviderNotice = AgentProviderNotice;

export interface RamblaAgentApplyConfigResult {
  /** A message from the provider about how the change takes effect. */
  readonly notice: RamblaAgentProviderNotice | null;
}

export type RamblaAgentRewindMode = "conversation" | "files" | "both";

export interface RamblaAgentRewindOptions extends RamblaRequestOptions {
  /** The user message to rewind to. */
  messageId: string;
  /** `capabilities.supportsRewind*` says which modes the agent supports. */
  mode: RamblaAgentRewindMode;
}

export interface RamblaAgentForkContextOptions extends RamblaRequestOptions {
  /** Take history up to this timeline position. */
  boundaryCursor?: FetchAgentTimelineCursor;
  /** Take history up to this message. */
  boundaryMessageId?: string;
}

export interface RamblaAgentForkContextResult {
  /** Pass this in `attachments` when creating the new agent. `null` when there is no history. */
  readonly attachment: AgentForkContextPayload["attachment"];
  readonly itemCount: number;
  readonly boundaryMessageId: string | null;
  readonly boundaryCursor: FetchAgentTimelineCursor | null;
}

export interface RamblaAgentSwitchProviderOptions
  extends RamblaAgentProviderSwitchTarget, RamblaRequestOptions {
  /**
   * What to do with a running turn. `"reject"` (the default) refuses the switch; `"interrupt"`
   * stops the turn once the new provider is known to be available. A turn waiting for a
   * permission answer always refuses the switch.
   */
  activeTurnBehavior?: "reject" | "interrupt";
}

export interface RamblaAgentSwitchProviderResult {
  readonly agent: RamblaAgent;
}

export interface RamblaAgentCommandsOptions {
  requestId?: string;
}

export type RamblaAgentCommandsResult = ListCommandsResponse["payload"];

export type RamblaAgentUpdate = Extract<
  SessionOutboundMessage,
  { type: "agent_update" }
>["payload"];

export type RamblaAgentStream = Extract<
  SessionOutboundMessage,
  { type: "agent_stream" }
>["payload"];

export type RamblaAgentUpdateHandler = (update: RamblaAgentUpdate) => void;

export type RamblaAgentTimelineEvent =
  | RamblaAgentStream
  | {
      agentId: string;
      event: { type: "replacement"; epoch: string };
    }
  | {
      /**
       * A conversation rewind removed the rows anchored in `[retireFromSeq, seq)` from the active
       * history. Rows after `seq` belong to the rewound conversation.
       */
      agentId: string;
      event: { type: "rewind"; epoch: string; seq: number; retireFromSeq: number };
    }
  | {
      agentId: string;
      subscriptionId: string;
      event: { type: "subscription_restored" };
    }
  | { agentId: string; event: { type: "error"; error: string } };

export type RamblaAgentTimelineSubscription = ReturnType<DaemonClient["subscribeAgentTimeline"]>;

export interface RamblaAgentTimelineHandle {
  append(item: Omit<PluginTimelineItem, "pluginId">): Promise<{ seq: number; epoch: string }>;
  /**
   * Fetches a fresh timeline page through the existing daemon RPC. If the daemon
   * includes an agent snapshot in the response, the parent handle is updated to
   * that value.
   */
  refetch(options?: RamblaAgentTimelineRefetchOptions): Promise<FetchAgentTimelinePayload>;
  /**
   * Walks bounded timeline pages one RPC at a time (`tail` -> `before`, or `after` when starting
   * forward from a cursor). Validates monotonic cursors, honors `signal`, rejects if history resets
   * or changes epoch mid-walk, and never issues `limit: 0`.
   */
  pages(options?: RamblaAgentTimelinePagesOptions): AsyncIterable<FetchAgentTimelinePayload>;
  /**
   * Fetches timeline history into memory in chronological order by walking bounded `pages()` RPCs.
   * Never issues an unbounded `limit: 0` request.
   *
   * Avoid on long chats: buffering an entire history uses memory proportional to chat length and
   * issues many round trips. Prefer `refetch()` for a single recent window or `pages()` to stream
   * and stop early. Pass `maxEntries` and `signal` when you must bound work.
   */
  fetchAll(
    options?: RamblaAgentTimelineFetchAllOptions,
  ): Promise<RamblaAgentTimelineFetchAllResult>;
  /**
   * Delivers live events only. After reconnect, subscription_restored precedes
   * subsequent updates. History may have been missed; use refetch() to request
   * the range you need. No history is fetched automatically. A replacement event
   * invalidates the previous epoch. A rewind event removes `[retireFromSeq, seq)`
   * from the active history without changing the epoch. Subscription errors
   * release this observation.
   * Await the returned unsubscribe function's `ready` promise before starting
   * work that must be observed. It rejects if establishment fails.
   */
  subscribe(handler: (event: RamblaAgentTimelineEvent) => void): RamblaAgentTimelineSubscription;
  /**
   * Searches the agent's whole history, one page at a time. Rejects when the history changes
   * between pages; search again from the first page.
   */
  search(
    query: string,
    options?: RamblaAgentTimelineSearchOptions,
  ): Promise<RamblaAgentTimelineSearchResult>;
  /** Every prompt in the agent's history, with its timeline position and a short preview. */
  listPrompts(options?: RamblaRequestOptions): Promise<RamblaAgentTimelinePromptsResult>;
}

export type RamblaAgentBackgroundWorkItem = AgentBackgroundWorkItem;

export interface RamblaAgentBackgroundWorkHandle {
  /** Stop one item and wait for provider confirmation. */
  stop(
    item: RamblaAgentBackgroundWorkItem,
    options?: { requestId?: string; timeout?: number },
  ): Promise<void>;
  /** Reads the agent's current background work once. */
  list(options?: {
    requestId?: string;
    timeout?: number;
  }): Promise<RamblaAgentBackgroundWorkItem[]>;
  /**
   * Calls `listener` with the agent's current list once the subscription is established, again
   * after each reconnect, then with the full list each time it changes. Returns the unsubscribe
   * function.
   *
   * When reading the current list fails, `options.onError` receives the error and `listener` is
   * not called; without `onError` the error is logged. The read is not retried: the next
   * reconnect reads the list again.
   */
  subscribe(
    listener: (items: RamblaAgentBackgroundWorkItem[]) => void,
    options?: RamblaAgentBackgroundWorkSubscribeOptions,
  ): () => void;
}

export interface RamblaAgentBackgroundWorkSubscribeOptions {
  /** Receives the error when reading the agent's current list fails. */
  onError?: (error: unknown) => void;
}

export type RamblaAgentQueueItem = AgentQueueItem;
export type RamblaAgentQueueState = AgentQueueListResult;
export type RamblaAgentQueueWithdrawResult = AgentQueueWithdrawResult;
export type RamblaAgentQueuePromoteResult = AgentQueuePromoteResult;

export interface RamblaAgentQueueSubscribeOptions {
  /** Receives the error when reading the agent's current queue fails. */
  onError?: (error: unknown) => void;
}

export interface RamblaAgentQueueHandle {
  list(options?: { requestId?: string; timeout?: number }): Promise<RamblaAgentQueueState>;
  withdraw(
    messageId: string,
    options?: { requestId?: string; timeout?: number },
  ): Promise<RamblaAgentQueueWithdrawResult>;
  promote(
    messageId: string,
    activeTurnBehavior: ActiveTurnBehavior,
    options?: { requestId?: string; timeout?: number },
  ): Promise<RamblaAgentQueuePromoteResult>;
  subscribe(
    listener: (state: RamblaAgentQueueState) => void,
    options?: RamblaAgentQueueSubscribeOptions,
  ): () => void;
}

export interface RamblaAgentHandle {
  readonly id: string;
  readonly address: AgentAddress;
  /**
   * `workspaceId` through `background` mirror the last snapshot this handle
   * observed. A handle from `ref()` reads `null` for all of them until
   * `refresh()`, `run()`, `waitForFinish()`, a timeline refetch, or
   * `subscribe()` delivers a snapshot. Optional snapshot values also read as
   * `null`; use `current()` when you need to distinguish those states.
   */
  readonly workspaceId: string | null;
  readonly cwd: string | null;
  readonly status: RamblaAgent["status"] | null;
  readonly capabilities: RamblaAgent["capabilities"] | null;
  readonly availableModes: RamblaAgent["availableModes"] | null;
  readonly pendingPermissions: RamblaAgent["pendingPermissions"] | null;
  readonly activeTurn: NonNullable<RamblaAgent["activeTurn"]> | null;
  readonly lastUsage: NonNullable<RamblaAgent["lastUsage"]> | null;
  readonly lastError: NonNullable<RamblaAgent["lastError"]> | null;
  /** @deprecated Use `controls` and `options`. */
  readonly features: NonNullable<RamblaAgent["features"]> | null;
  /** The provider options the agent runs with: `config.json` defaults merged with its own. */
  readonly options: NonNullable<RamblaAgent["options"]> | null;
  /** How the provider wants its options drawn. Controls hold no value; read `options`. */
  readonly controls: NonNullable<RamblaAgent["controls"]> | null;
  /** Data plugins stored on the agent. Rambla never reads a key. */
  readonly metadata: NonNullable<RamblaAgent["metadata"]> | null;
  readonly runtimeInfo: NonNullable<RamblaAgent["runtimeInfo"]> | null;
  readonly archivedAt: NonNullable<RamblaAgent["archivedAt"]> | null;
  readonly provider: RamblaAgent["provider"] | null;
  readonly title: string | null;
  readonly labels: Readonly<RamblaAgent["labels"]> | null;
  readonly model: string | null;
  readonly currentModeId: string | null;
  /** The configured thinking option; `null` also means the provider default. */
  readonly thinkingOptionId: string | null;
  /** The thinking option in use, including a provider default. */
  readonly effectiveThinkingOptionId: string | null;
  readonly requiresAttention: boolean | null;
  readonly attentionReason: NonNullable<RamblaAgent["attentionReason"]> | null;
  readonly attentionTimestamp: string | null;
  readonly sessionMetrics: NonNullable<RamblaAgent["sessionMetrics"]> | null;
  readonly createdAt: string | null;
  readonly updatedAt: string | null;
  readonly lastUserMessageAt: string | null;
  /** Hidden from default lists, tabs and notifications. */
  readonly background: boolean | null;
  readonly timeline: RamblaAgentTimelineHandle;
  readonly backgroundWork: RamblaAgentBackgroundWorkHandle;
  readonly queue: RamblaAgentQueueHandle;
  /** Subagents the provider runs inside this agent's session, not Rambla child agents. */
  readonly providerSubagents: RamblaAgentProviderSubagentsHandle;
  current(): RamblaAgent | null;
  refresh(requestId?: string): Promise<RamblaAgentRefetchResult | null>;
  /**
   * Reopens the provider session with current configuration, rerunning session-open hooks.
   * Interrupts a running turn and returns the refreshed snapshot.
   */
  reload(options?: { requestId?: string }): Promise<RamblaAgentRefetchResult | null>;
  send(text: string, options?: RamblaAgentSendOptions): Promise<void>;
  /** Stops the running turn. */
  cancel(options?: RamblaRequestOptions): Promise<void>;
  /** Permanently deletes the agent and its history. Use `archive()` to keep them. */
  delete(options?: RamblaRequestOptions): Promise<void>;
  unarchive(options?: RamblaRequestOptions): Promise<void>;
  clearAttention(options?: RamblaRequestOptions): Promise<void>;
  update(patch: RamblaAgentUpdatePatch, options?: RamblaRequestOptions): Promise<void>;
  /**
   * Changes model, mode, thinking and provider options in one request, so nothing else can
   * interleave between them. A provider rejection can still leave some of them applied.
   */
  applyConfig(
    patch: RamblaAgentConfigPatch,
    options?: RamblaAgentApplyConfigOptions,
  ): Promise<RamblaAgentApplyConfigResult>;
  /** Returns the conversation, the files, or both to an earlier user message. */
  rewind(options: RamblaAgentRewindOptions): Promise<void>;
  /** Packages the agent's history as an attachment for a new agent. */
  buildForkContext(options?: RamblaAgentForkContextOptions): Promise<RamblaAgentForkContextResult>;
  /**
   * Moves the chat to another provider without sending a prompt. The next prompt you send runs
   * there and carries the earlier conversation. Throws `AgentProviderSwitchError` when the host
   * rejects the switch.
   */
  switchProvider(
    options: RamblaAgentSwitchProviderOptions,
  ): Promise<RamblaAgentSwitchProviderResult>;
  respondToPermission(options: RamblaAgentRespondToPermissionOptions): Promise<void>;
  /**
   * Changes the agent's own options: top-level keys replace, `null` removes the key so the
   * `config.json` default (or the provider's own default) applies again. Resolves once the
   * provider has applied the patch; a provider that cannot apply a key live rejects it.
   */
  setOptions(patch: Record<string, unknown>): Promise<void>;
  /** Top-level keys replace; `null` removes the key. Needs a host with `entityMetadata`. */
  setMetadata(patch: Record<string, JsonValue>): Promise<void>;
  /** Sends a prompt and resolves when that turn finishes or needs attention. */
  run(text: string, options?: RamblaAgentRunOptions): Promise<RamblaAgentRunResult>;
  /** Waits for the current turn, including one started with `prompt`. */
  waitForFinish(timeoutMs?: number): Promise<RamblaAgentRunResult>;
  /**
   * Asks the running session for the slash commands and skills it actually
   * loaded. Providers answer from the live session, so this sees built-in and
   * bundled entries that no directory scan can find. The payload carries its own
   * `error` string; a provider that cannot answer reports it there rather than
   * rejecting.
   */
  commands(options?: RamblaAgentCommandsOptions): Promise<RamblaAgentCommandsResult>;
  archive(): Promise<{ archivedAt: string }>;
  detach(): Promise<void>;
  subscribe(handler: (update: RamblaAgentUpdate) => void): () => void;
}

export interface RamblaAgentActions {
  list(options: RamblaAgentListOptions & { subscribe: {} }): Promise<
    RamblaAgentListResult & {
      subscriptionId: string;
      subscription: OwnedSubscription<RamblaAgentListResult>;
    }
  >;
  list(options?: RamblaAgentListOptions): Promise<RamblaAgentListResult>;
  ref(agent: string | RamblaAgent): RamblaAgentHandle;
  create(options: RamblaAgentCreateOptions): Promise<RamblaAgentHandle>;
  /** Lists provider sessions that no agent holds and `import` can bring in. */
  listRecentProviderSessions(
    options?: RamblaRecentProviderSessionsOptions,
  ): Promise<RamblaRecentProviderSessionsResult>;
  /** Imports a provider session as an agent. */
  import(options: RamblaAgentImportOptions): Promise<RamblaAgentHandle>;
  /**
   * Local event subscription over the low-level driver's agent_update stream.
   * The returned function only removes this SDK listener.
   */
  subscribe(handler: RamblaAgentUpdateHandler): () => void;
  /**
   * Calls `listener` with the host's attention alerts: an agent finished, failed or asks for
   * permission. Not every turn raises one. Delivers live events only: await `ready` before starting work whose outcome you must hear about. Release it by
   * calling it, with `release()`, or by disposing the API.
   */
  subscribeAttention(
    listener: (event: RamblaAgentAttentionEvent) => void,
  ): RamblaAgentAttentionSubscription;
}

export type RamblaProviderModelsResult = ListProviderModelsResponseMessage["payload"];
export type RamblaProviderModesResult = ListProviderModesResponseMessage["payload"];
type RamblaProviderControlsDraft = ProviderControlsListRequestMessage["draftConfig"];
export interface RamblaProviderControlsInput extends Omit<
  RamblaProviderControlsDraft,
  "provider" | "model"
> {
  /** Provider and model in `provider/model` format. */
  provider: string;
}
export type RamblaProviderControlsResult = ProviderControlsListResponseMessage["payload"];
/** @deprecated Use `RamblaProviderControlsInput`. */
export type RamblaProviderFeaturesInput = Omit<
  ListProviderFeaturesRequestMessage["draftConfig"],
  "provider" | "model"
> & { provider: string };
/** @deprecated Use `RamblaProviderControlsResult`. */
export type RamblaProviderFeaturesResult = ListProviderFeaturesResponseMessage["payload"];
export type RamblaProviderAvailabilityResult = ListAvailableProvidersResponse["payload"];
export type RamblaProviderSnapshotResult = GetProvidersSnapshotResponseMessage["payload"];
export type RamblaProviderSnapshotUpdate = Extract<
  SessionOutboundMessage,
  { type: "providers_snapshot_update" }
>["payload"];
export type RamblaProviderRefreshResult = RefreshProvidersSnapshotResponseMessage["payload"];
export type RamblaProviderDiagnosticResult = ProviderDiagnosticResponseMessage["payload"];
export type RamblaProviderUsageResult = ProviderUsageListResponseMessage["payload"];
export interface RamblaProviderUsageOptions {
  requestId?: string;
}

export interface RamblaProviderListOptions {
  cwd?: string;
  requestId?: string;
}

export interface RamblaProviderRefreshOptions {
  cwd?: string;
  providers?: RamblaAgentProvider[];
  requestId?: string;
}

export interface RamblaProviderWaitOptions extends RamblaProviderListOptions {
  timeoutMs?: number;
}

export interface RamblaProviderActions {
  listModels(
    provider: RamblaAgentProvider,
    options?: RamblaProviderListOptions,
  ): Promise<RamblaProviderModelsResult>;
  listModes(
    provider: RamblaAgentProvider,
    options?: RamblaProviderListOptions,
  ): Promise<RamblaProviderModesResult>;
  /**
   * The controls a draft agent would show and the options it would run with, resolved by the
   * daemon from `config.json` defaults and the draft's own `providerOptions`.
   */
  listControls(
    draftConfig: RamblaProviderControlsInput,
    options?: { requestId?: string },
  ): Promise<RamblaProviderControlsResult>;
  /** @deprecated Use `listControls`. */
  listFeatures(
    draftConfig: RamblaProviderFeaturesInput,
    options?: { requestId?: string },
  ): Promise<RamblaProviderFeaturesResult>;
  listAvailable(options?: { requestId?: string }): Promise<RamblaProviderAvailabilityResult>;
  snapshot(options?: RamblaProviderListOptions): Promise<RamblaProviderSnapshotResult>;
  /** Resolves after the daemon's lazy provider discovery has finished. */
  waitForReady(options?: RamblaProviderWaitOptions): Promise<RamblaProviderSnapshotResult>;
  refresh(options?: RamblaProviderRefreshOptions): Promise<RamblaProviderRefreshResult>;
  diagnostic(
    provider: RamblaAgentProvider,
    options?: { requestId?: string },
  ): Promise<RamblaProviderDiagnosticResult>;
  /** @deprecated Use `rambla.usage.list()`. */
  listUsage(options?: RamblaProviderUsageOptions): Promise<RamblaProviderUsageResult>;
  subscribe(handler: (update: RamblaProviderSnapshotUpdate) => void): () => void;
}

export interface RamblaConfigActions {
  /**
   * Reads daemon config through the existing config RPC. Provider profiles,
   * custom provider entries, keys/env, custom binaries, and provider enablement
   * are currently config-file-shaped daemon state, so the SDK exposes this raw
   * typed surface instead of pretending there are higher-level provider-settings
   * RPCs.
   */
  get(requestId?: string): Promise<{ requestId: string; config: MutableDaemonConfig }>;
  /**
   * Patches daemon config through the existing config RPC. The daemon validates
   * and persists supported fields; unsupported provider/settings workflows remain
   * daemon gaps until first-class RPCs exist.
   */
  patch(
    config: MutableDaemonConfigPatch,
    requestId?: string,
  ): Promise<{ requestId: string; config: MutableDaemonConfig }>;
}

export interface AccessStatus {
  policy: AccessPolicy;
  currentAccount: AccessAccountSummary & { permissions: DaemonPermission[] };
}

export interface RamblaAccessActions {
  status(): Promise<AccessStatus>;
  setPolicy(input: { mode?: AccessMode; relayRequiresAuth?: true }): Promise<AccessPolicy>;
  accounts: {
    list(): Promise<AccessAccountsSnapshot>;
    observe(listener: (snapshot: AccessAccountsSnapshot) => void): () => void;
    upsertExternal(input: AccessAccountUpsertExternalInput): Promise<AccessAccountEntry>;
    update(
      accountId: string,
      patch: {
        label?: string;
        permissions?: readonly DaemonPermission[];
        metadata?: Record<string, JsonValue>;
      },
    ): Promise<AccessAccountEntry>;
    revoke(accountId: string): Promise<{ revoked: boolean }>;
  };
  credentials: {
    revoke(credentialId: string): Promise<{ revoked: boolean }>;
  };
  invitations: {
    create(
      input: AccessInvitationRequest,
    ): Promise<{ invitation: AccessInvitationSummary; token: string }>;
    list(): Promise<AccessInvitationSummary[]>;
    revoke(invitationId: string): Promise<{ revoked: boolean }>;
  };
  sessions: {
    list(options?: { includeInternal?: boolean }): Promise<DaemonSessionSummary[]>;
    evict(target: AccessSessionEvictTarget): Promise<{ evicted: number }>;
    setScope(
      sessionId: string,
      scope: SessionScope | null,
    ): Promise<{ sessionId: string; updated: boolean; scope: SessionScope | null }>;
  };
}

export interface RamblaApi {
  readonly hosts: RamblaHostActions;
  readonly authentication: DaemonClient["authentication"];
  readonly access: RamblaAccessActions;
  dispose(): Promise<void>;
  observeEvents: DaemonClient["observeEvents"];
  readonly terminals: RamblaTerminalActions;
  readonly workspaces: RamblaWorkspaceActions;
  readonly projects: RamblaProjectActions;
  readonly agents: RamblaAgentActions;
  readonly providers: RamblaProviderActions;
  /** Quota and balance reports for the accounts on the host. Needs the `daemon.read` permission. */
  readonly usage: RamblaUsageActions;
  /** Prompts the host runs on a cron cadence. Needs the `automation.manage` permission. */
  readonly schedules: RamblaScheduleActions;
  readonly config: RamblaConfigActions;
}

export interface RamblaClient extends RamblaApi {
  connect(): Promise<void>;
  close(): Promise<void>;
  ensureConnected(): void;
  getConnectionState(): ConnectionState;
}

function toProviderSwitchTarget({
  options,
  ...target
}: RamblaAgentProviderSwitchTarget): AgentProviderSwitchTarget {
  return { ...target, ...(options !== undefined ? { providerOptions: options } : {}) };
}

function toSendMessageOptions({
  providerSwitch,
  ...options
}: RamblaAgentSendOptions = {}): SendMessageOptions {
  return {
    ...options,
    ...(providerSwitch ? { providerSwitch: toProviderSwitchTarget(providerSwitch) } : {}),
  };
}

export function createRamblaClient(config: RamblaClientConfig): RamblaClient {
  const daemonClient = new DaemonClient({
    ...config,
    capabilities: { ...SDK_CLIENT_CAPABILITIES, ...config.capabilities },
    clientId: config.clientId ?? createGeneratedClientId(),
    clientType: "cli",
  });
  const api = createRamblaApi(daemonClient);
  return {
    ...api,
    connect: () => daemonClient.connect(),
    close: async () => {
      try {
        await api.dispose();
      } finally {
        await daemonClient.close();
      }
    },
    ensureConnected: () => daemonClient.ensureConnected(),
    getConnectionState: () => daemonClient.getConnectionState(),
  };
}

function toDaemonAgentCreateOptions(
  options: RamblaAgentCreateOptions,
  placement?: { workspaceId: string; cwd: string },
  serverId?: string,
): CreateAgentRequestOptions {
  const { config: agentConfig, cwd, parent, title, prompt, ...requestOptions } = options;
  const {
    provider: providerModel,
    options: ownOptions,
    featureValues,
    ...runtimeConfig
  } = agentConfig;
  // COMPAT(featureValues): added in v0.15.0, remove after 2027-05-01. An explicit option wins.
  const providerOptions = featureValues ? { ...featureValues, ...ownOptions } : ownOptions;
  const { provider, model } = parseProviderModel(providerModel);
  const relationship = parent ? encodeParent(parent, serverId) : {};
  return {
    ...requestOptions,
    config: {
      ...runtimeConfig,
      provider,
      model,
      cwd: placement?.cwd ?? cwd,
      ...(title !== undefined ? { title } : {}),
      ...(providerOptions !== undefined ? { providerOptions } : {}),
    },
    ...(placement ? { workspaceId: placement.workspaceId } : {}),
    ...(parent
      ? {
          ...relationship,
          labels: { ...requestOptions.labels, ...relationship.labels },
        }
      : {}),
    ...(prompt !== undefined ? { initialPrompt: prompt } : {}),
  };
}

export function createRamblaApi(
  daemonClient: DaemonClient,
  scopeOptions?: { signal?: AbortSignal },
): RamblaApi {
  const resources = new Set<OwnedResource<unknown>>();
  const agentListeners = new Set<RamblaAgentUpdateHandler>();
  const workspaceListeners = new Set<RamblaWorkspaceUpdateHandler>();
  const lifetime = new AbortController();
  const assertActive = () => {
    if (!lifetime.signal.aborted) return;
    // A closed client says why, which explains more than this API's own state.
    daemonClient.assertOpen();
    throw new Error("Rambla API is disposed");
  };
  // dispose() releases what is still open. `closed` forgets the rest, however each one ended.
  const own: Own = (create) => {
    assertActive();
    const resource = create();
    resources.add(resource);
    void resource.closed.then(() => resources.delete(resource));
    return resource.handle;
  };
  const ownObservation = <T extends OwnedSubscription<unknown>>(create: () => T): T =>
    own(() => observationResource(create()));
  const listenAgents = (handler: RamblaAgentUpdateHandler) => {
    assertActive();
    agentListeners.add(handler);
    return () => {
      agentListeners.delete(handler);
    };
  };
  const listenWorkspaces = (handler: RamblaWorkspaceUpdateHandler) => {
    assertActive();
    workspaceListeners.add(handler);
    return () => {
      workspaceListeners.delete(handler);
    };
  };
  const createAgentHandle = createAgentHandleFactory(
    daemonClient,
    listenAgents,
    (agentId, handler) =>
      own(() =>
        subscribeTimeline(agentId, daemonClient.observeTimeline([agentId]), handler, (error) =>
          console.error("Timeline subscription cleanup failed", error),
        ),
      ),
    () => ownObservation(() => daemonClient.observeAgentBackgroundWork()),
    own,
  );
  const createAgent = async (
    options: RamblaAgentCreateOptions,
    placement?: { workspaceId: string; cwd: string },
  ) => {
    const serverId = daemonClient.getLastServerInfoMessage()?.serverId;
    const foreignParent =
      options.background === undefined ? foreignParentHandle(options.parent, serverId) : null;
    const resolved = foreignParent
      ? await inheritParentBackground(options, foreignParent)
      : options;
    const agent = await daemonClient.createAgent(
      toDaemonAgentCreateOptions(resolved, placement, serverId),
    );
    return createAgentHandle(agent);
  };
  const terminals = createTerminalActions(
    daemonClient,
    async (workspaceId) => {
      const workspace = await createWorkspaceHandle(workspaceId).refresh();
      if (!workspace?.workspaceDirectory) {
        throw new Error(`Workspace ${workspaceId} is not active or has no available directory`);
      }
      return workspace.workspaceDirectory;
    },
    own,
  );
  const createWorkspaceHandle = createWorkspaceHandleFactory(
    daemonClient,
    createAgent,
    terminals,
    listenWorkspaces,
  );

  let disposal: Promise<void> | null = null;
  const dispose = (): Promise<void> => {
    if (disposal) return disposal;
    lifetime.abort();
    scopeOptions?.signal?.removeEventListener("abort", abort);
    agentListeners.clear();
    workspaceListeners.clear();
    disposal = Promise.allSettled([...resources].map((resource) => resource.release())).then(
      (results) => {
        resources.clear();
        const failures = results.flatMap((result) =>
          result.status === "rejected" ? [result.reason] : [],
        );
        if (failures.length)
          throw new AggregateError(failures, "Failed to release API subscriptions");
        return undefined;
      },
    );
    return disposal;
  };
  const abort = () => {
    void dispose().catch((error) => console.error("API subscription cleanup failed", error));
  };
  if (scopeOptions?.signal?.aborted) abort();
  else scopeOptions?.signal?.addEventListener("abort", abort, { once: true });

  const observeEvents: DaemonClient["observeEvents"] = (events, options) =>
    ownObservation(() => daemonClient.observeEvents(events, options));

  const subscribeEvent = (
    event: "project.update" | "providers_snapshot_update",
    update: (message: SessionOutboundMessage) => void,
  ): (() => void) => {
    const observation = observeEvents([event]);
    observation.subscribe({ snapshot: () => {}, update });
    return () => {
      void observation
        .release()
        .catch((error) => console.error("Event subscription cleanup failed", error));
    };
  };

  function listWorkspaces(options: RamblaWorkspaceListOptions & { subscribe: {} }): Promise<
    RamblaWorkspaceListResult & {
      subscriptionId: string;
      subscription: OwnedSubscription<RamblaWorkspaceListResult>;
    }
  >;
  function listWorkspaces(options?: RamblaWorkspaceListOptions): Promise<RamblaWorkspaceListResult>;
  async function listWorkspaces(
    options?: RamblaWorkspaceListOptions,
  ): Promise<RamblaWorkspaceListResult> {
    if (!options?.subscribe) return daemonClient.fetchWorkspaces(options);
    if (options.subscribe.subscriptionId !== undefined)
      throw new Error("Subscription IDs are assigned by the host");
    const subscription = ownObservation(() => daemonClient.observeWorkspaces(options));
    subscription.subscribe({
      snapshot: () => {},
      update: (message) => {
        if (message.type === "workspace_update")
          for (const listener of workspaceListeners) listener(message.payload);
      },
    });
    return { ...(await subscription.ready), subscription };
  }

  function listAgents(options: RamblaAgentListOptions & { subscribe: {} }): Promise<
    RamblaAgentListResult & {
      subscriptionId: string;
      subscription: OwnedSubscription<RamblaAgentListResult>;
    }
  >;
  function listAgents(options?: RamblaAgentListOptions): Promise<RamblaAgentListResult>;
  async function listAgents(options?: RamblaAgentListOptions): Promise<RamblaAgentListResult> {
    if (!options?.subscribe) return daemonClient.fetchAgents(options);
    if (options.subscribe.subscriptionId !== undefined)
      throw new Error("Subscription IDs are assigned by the host");
    const subscription = ownObservation(() => daemonClient.observeAgents(options));
    subscription.subscribe({
      snapshot: () => {},
      update: (message) => {
        if (message.type === "agent_update")
          for (const listener of agentListeners) listener(message.payload);
      },
    });
    return { ...(await subscription.ready), subscription };
  }

  return {
    dispose,
    hosts: createHostActions(daemonClient, {
      own,
      assertActive,
      signal: lifetime.signal,
      api: createRamblaApi,
    }),
    observeEvents,
    terminals,
    projects: createProjectActions({ client: daemonClient, subscribeEvent }),
    workspaces: {
      labels: createWorkspaceLabelActions({ client: daemonClient, own }),
      listArchived: (options) => listArchivedWorkspaces(daemonClient, options),
      list: listWorkspaces,
      ref: (workspace) => createWorkspaceHandle(workspace),
      open: (input, requestId) =>
        openWorkspace(daemonClient, createWorkspaceHandle, input, requestId),
      create: async ({ requestId, agent, ...options }) => {
        const result = await daemonClient.createWorkspace(
          {
            ...options,
            ...(agent
              ? {
                  agent: toDaemonAgentCreateOptions(
                    agent,
                    undefined,
                    daemonClient.getLastServerInfoMessage()?.serverId,
                  ),
                }
              : {}),
          },
          requestId,
        );
        if (result.error || !result.workspace) {
          throw new Error(result.error ?? "The daemon did not create a workspace");
        }
        return createWorkspaceHandle(result.workspace);
      },
      archive: (
        workspace: string | RamblaWorkspaceHandle,
        options?: RamblaWorkspaceArchiveOptions | string,
      ) => archiveWorkspace(daemonClient, resolveWorkspaceId(workspace), options),
      subscribe: listenWorkspaces,
    },
    agents: {
      list: listAgents,
      ref: (agent) => createAgentHandle(agent),
      create: (options) => createAgent(options),
      listRecentProviderSessions: (options) => listRecentProviderSessions(daemonClient, options),
      import: async (options) => createAgentHandle(await importAgentSession(daemonClient, options)),
      subscribe: listenAgents,
      subscribeAttention: (listener) =>
        subscribeAgentAttention({ client: daemonClient, own, listener }),
    },
    authentication: {
      ...daemonClient.authentication,
      observeSources: (options) =>
        ownObservation(() =>
          daemonClient.authentication.observeSources({
            signal: options?.signal
              ? AbortSignal.any([lifetime.signal, options.signal])
              : lifetime.signal,
          }),
        ),
      observeAttempt: (id, options) =>
        ownObservation(() =>
          daemonClient.authentication.observeAttempt(id, {
            signal: options?.signal
              ? AbortSignal.any([lifetime.signal, options.signal])
              : lifetime.signal,
          }),
        ),
    },
    providers: {
      listModels: (provider, options) => daemonClient.listProviderModels(provider, options),
      listModes: (provider, options) => daemonClient.listProviderModes(provider, options),
      listFeatures: ({ provider: providerModel, ...draftConfig }, options) => {
        const { provider, model } = parseProviderModel(providerModel);
        return daemonClient.listProviderFeatures({ ...draftConfig, provider, model }, options);
      },
      listControls: ({ provider: providerModel, ...draftConfig }, options) => {
        const { provider, model } = parseProviderModel(providerModel);
        return daemonClient.listProviderControls({ ...draftConfig, provider, model }, options);
      },
      listAvailable: (options) => daemonClient.listAvailableProviders(options),
      snapshot: (options) => daemonClient.getProvidersSnapshot(options),
      waitForReady: (options) =>
        waitForProvidersReady(
          daemonClient,
          observeEvents(["providers_snapshot_update"]),
          lifetime.signal,
          options,
        ),
      refresh: (options) => daemonClient.refreshProvidersSnapshot(options),
      diagnostic: (provider, options) => daemonClient.getProviderDiagnostic(provider, options),
      listUsage: (options) => listProviderUsage(daemonClient, options),
      subscribe: (handler) => {
        return subscribeEvent("providers_snapshot_update", (message) => {
          if (message.type === "providers_snapshot_update") handler(message.payload);
        });
      },
    },
    usage: createUsageActions(daemonClient),
    schedules: createScheduleActions(daemonClient),
    config: {
      get: (requestId) => daemonClient.getDaemonConfig(requestId),
      patch: (patch, requestId) => daemonClient.patchDaemonConfig(patch, requestId),
    },
    access: {
      status: async () => {
        const result = await daemonClient.getAccessStatus();
        return { policy: result.policy, currentAccount: result.currentAccount };
      },
      setPolicy: async (input) => (await daemonClient.setAccessPolicy(input)).policy,
      accounts: {
        list: () => daemonClient.listAccessAccounts(),
        observe: (listener) => {
          const subscription = ownObservation(() => daemonClient.observeAccessAccounts());
          attachAccessAccountsListener(subscription, listener);
          return () => {
            void subscription
              .release()
              .catch((error) =>
                console.error("Access accounts subscription cleanup failed", error),
              );
          };
        },
        upsertExternal: async (input) =>
          (await daemonClient.upsertExternalAccessAccount(input)).account,
        update: async (accountId, { permissions, ...patch }) =>
          (
            await daemonClient.updateAccessAccount({
              accountId,
              ...patch,
              ...(permissions !== undefined ? { permissions: [...permissions] } : {}),
            })
          ).account,
        revoke: async (accountId) => ({
          revoked: (await daemonClient.revokeAccessAccount(accountId)).revoked,
        }),
      },
      credentials: {
        revoke: async (credentialId) => ({
          revoked: (await daemonClient.revokeAccessCredential(credentialId)).revoked,
        }),
      },
      invitations: {
        create: async (input) => {
          const created = await daemonClient.createAccessInvitation(input);
          return { invitation: created.invitation, token: created.token };
        },
        list: async () => (await daemonClient.listAccessInvitations()).invitations,
        revoke: async (invitationId) => ({
          revoked: (await daemonClient.revokeAccessInvitation(invitationId)).revoked,
        }),
      },
      sessions: {
        list: async (options) => (await daemonClient.listConnectedClients(options)).sessions,
        evict: async (target) => ({
          evicted: (await daemonClient.evictAccessSessions(target)).evicted,
        }),
        setScope: async (sessionId, scope) => {
          const result = await daemonClient.setAccessSessionScope(sessionId, scope);
          return { sessionId: result.sessionId, updated: result.updated, scope: result.scope };
        },
      },
    },
  };
}

type WorkspaceHandleFactory = (workspace: string | RamblaWorkspace) => RamblaWorkspaceHandle;
type AgentHandleFactory = (agent: string | RamblaAgent) => RamblaAgentHandle;
type CreateAgent = (
  options: RamblaAgentCreateOptions,
  placement?: { workspaceId: string; cwd: string },
) => Promise<RamblaAgentHandle>;

function createWorkspaceHandleFactory(
  daemonClient: DaemonClient,
  createAgent: CreateAgent,
  terminals: RamblaTerminalActions,
  listen: (handler: RamblaWorkspaceUpdateHandler) => () => void,
): WorkspaceHandleFactory {
  return (workspace) => {
    const id = typeof workspace === "string" ? workspace : workspace.id;
    let current = typeof workspace === "string" ? null : workspace;

    const refresh = async (options?: { requestId?: string }) => {
      current = await daemonClient.findWorkspace(id, options);
      return current;
    };

    return {
      id,
      get projectId() {
        return current?.projectId ?? null;
      },
      get directory() {
        return current?.workspaceDirectory ?? null;
      },
      get name() {
        return current?.name ?? null;
      },
      get status() {
        return current?.status ?? null;
      },
      get metadata() {
        return current?.metadata ?? null;
      },
      agents: {
        create: async (options) => {
          const snapshot = current ?? (await refresh());
          if (!snapshot?.workspaceDirectory) {
            throw new Error(`Workspace ${id} has no available directory`);
          }
          return createAgent(
            { ...options, cwd: snapshot.workspaceDirectory },
            { workspaceId: id, cwd: snapshot.workspaceDirectory },
          );
        },
      },
      terminals: {
        create: (options) => terminals.create({ ...options, workspaceId: id }),
        list: (options) => terminals.list({ ...options, workspaceId: id }),
      },
      scripts: createWorkspaceScriptsHandle({ client: daemonClient, workspaceId: id }),
      current: () => current,
      refresh,
      setTitle: (title, requestId) => daemonClient.setWorkspaceTitle(id, title, requestId),
      setMetadata: async (patch) => {
        const metadata = await daemonClient.setWorkspaceMetadata(id, patch);
        if (current) current = { ...current, metadata };
      },
      setPinned: (pinned) => daemonClient.setWorkspacePinned(id, pinned),
      setLabel: (name, options) =>
        assignWorkspaceLabel({
          client: daemonClient,
          workspaceId: id,
          name,
          assigned: options.assigned,
          color: options.color,
        }),
      clearAttention: (options) =>
        daemonClient.clearWorkspaceAttention(id, toRequestOptions(options)),
      markUnread: async (options) => {
        // COMPAT(workspaceMarkUnread): added in v0.5.0, remove gate after 2027-08-20.
        requireHostFeature(
          daemonClient,
          "workspaceMarkUnread",
          "Update the host to mark workspaces unread.",
        );
        const { requestId, timeout } = toRequestOptions(options);
        await daemonClient.markWorkspaceUnread(id, requestId, timeout);
      },
      inspectRecovery: (options) => inspectWorkspaceRecovery(daemonClient, id, options),
      restore: async (options) => {
        await restoreWorkspace(daemonClient, id, options);
        if (current) current = { ...current, archivingAt: null };
      },
      setBaseBranch: (options) =>
        daemonClient.setWorkspaceBaseBranch({ ...options, workspaceId: id }),
      archive: async (options?: RamblaWorkspaceArchiveOptions | string) => {
        const result = await archiveWorkspace(daemonClient, id, options);
        if (current) {
          current = { ...current, archivingAt: result.archivedAt };
        }
        return result;
      },
      subscribe: (handler) =>
        listen((update) => {
          if (update.kind === "upsert" && update.workspace.id === id) {
            current = update.workspace;
            handler(update);
          }
          if (update.kind === "remove" && update.id === id) {
            handler(update);
          }
        }),
    };
  };
}

function subscribeAgentObservation<T>(
  createObservation: () => OwnedSubscription<unknown>,
  fetchSnapshot: () => Promise<T>,
  extractUpdate: (message: SessionOutboundMessage) => T | null,
  listener: (value: T) => void,
  options: { onError?: (error: unknown) => void; label: string },
): () => void {
  const observation = createObservation();
  // Bumped by every delivery so a list answered after a newer update is dropped.
  let sequence = 0;
  let released = false;
  const reportError = (error: unknown) => {
    if (released) return;
    if (options.onError) options.onError(error);
    else console.error(`${options.label} subscription failed`, error);
  };
  observation.subscribe({
    error: reportError,
    snapshot: () => {
      const listed = ++sequence;
      void fetchSnapshot()
        .then((value) => {
          if (!released && listed === sequence) listener(value);
          return undefined;
        })
        .catch(reportError);
    },
    update: (message) => {
      const value = extractUpdate(message);
      if (value === null) return;
      sequence++;
      listener(value);
    },
  });
  return () => {
    released = true;
    void observation
      .release()
      .catch((error) => console.error(`${options.label} subscription cleanup failed`, error));
  };
}

function createAgentHandleFactory(
  daemonClient: DaemonClient,
  listen: (handler: RamblaAgentUpdateHandler) => () => void,
  subscribeAgentTimeline: DaemonClient["subscribeAgentTimeline"],
  observeBackgroundWork: () => ReturnType<DaemonClient["observeAgentBackgroundWork"]>,
  own: Own,
): AgentHandleFactory {
  return (agent) => {
    const id = typeof agent === "string" ? agent : agent.id;
    let current = typeof agent === "string" ? null : agent;

    // The host decides what an update or config change resolves to, so read it back.
    const readBackSnapshot = async (options: RamblaRequestOptions | undefined) => {
      if (!current) return;
      try {
        const result = await daemonClient.fetchAgent({ agentId: id, timeout: options?.timeoutMs });
        current = result?.agent ?? null;
      } catch {
        // The change already happened; rejecting would report it as failed.
      }
    };

    const fetchTimelinePageWithSnapshot = async (options: FetchAgentTimelineOptions = {}) => {
      const result = await daemonClient.fetchAgentTimeline(id, options);
      if (result.agent) {
        current = result.agent;
      }
      return result;
    };

    let serverId = daemonClient.getLastServerInfoMessage()?.serverId;
    const handle: RamblaAgentHandle = {
      id,
      get address() {
        serverId ??= daemonClient.getLastServerInfoMessage()?.serverId;
        if (!serverId) throw new Error("Connect to a host before obtaining an agent address");
        return { serverId, agentId: id };
      },
      timeline: {
        append: (item) => daemonClient.appendAgentTimelineItem(id, item),
        refetch: ({ requestId, timeoutMs, ...options } = {}) =>
          fetchTimelinePageWithSnapshot({
            ...options,
            ...toRequestOptions({ requestId, timeoutMs }),
          }),
        pages: (options) => iterateAgentTimelinePages(fetchTimelinePageWithSnapshot, options),
        fetchAll: (options) => fetchAllAgentTimeline(fetchTimelinePageWithSnapshot, options),
        subscribe: (handler) =>
          subscribeAgentTimeline(id, (message) => {
            switch (message.type) {
              case "agent_stream":
                return handler(message.payload);
              case "agent.timeline.subscription_restored":
                return handler({
                  agentId: id,
                  subscriptionId: message.payload.subscriptionId,
                  event: { type: "subscription_restored" },
                });
              case "agent.timeline.error":
                return handler({
                  agentId: id,
                  event: { type: "error", error: message.payload.error },
                });
              case "agent.timeline.replacement":
                return handler({
                  agentId: id,
                  event: { type: "replacement", epoch: message.payload.epoch },
                });
              case "agent.timeline.rewind":
                return handler({
                  agentId: id,
                  event: {
                    type: "rewind",
                    epoch: message.payload.epoch,
                    seq: message.payload.seq,
                    retireFromSeq: message.payload.retireFromSeq,
                  },
                });
            }
          }),
        search: async (query, options) => {
          const { epoch, locations, nextCursor } = await daemonClient.searchAgentTimeline({
            agentId: id,
            query,
            cursor: options?.cursor,
            ...toRequestOptions(options),
          });
          return { epoch, locations, nextCursor };
        },
        listPrompts: async (options) => {
          const { epoch, prompts } = await daemonClient.listAgentTimelinePrompts(
            id,
            toRequestOptions(options),
          );
          return { epoch, prompts };
        },
      },
      backgroundWork: {
        stop: (item, options) => daemonClient.stopAgentBackgroundWork(id, item, options),
        list: (options) => daemonClient.listAgentBackgroundWork(id, options),
        subscribe: (listener, options) =>
          subscribeAgentObservation(
            observeBackgroundWork,
            () => daemonClient.listAgentBackgroundWork(id),
            (message) =>
              message.type === "agent.background_work.update" && message.payload.agentId === id
                ? message.payload.items
                : null,
            listener,
            { onError: options?.onError, label: "Background work" },
          ),
      },
      queue: {
        list: (options) => daemonClient.listAgentQueue(id, options),
        withdraw: (messageId, options) =>
          daemonClient.withdrawAgentQueueItem(id, messageId, options),
        promote: (messageId, activeTurnBehavior, options) =>
          daemonClient.promoteAgentQueueItem(id, messageId, activeTurnBehavior, options),
        subscribe: (listener, options) => {
          const store = daemonClient.agentQueue(id);
          let lastDelivered: unknown = null;
          let lastReportedError: Error | null = null;
          const deliver = () => {
            const snapshot = store.getSnapshot();
            if (snapshot.error) {
              if (snapshot.error !== lastReportedError) {
                lastReportedError = snapshot.error;
                if (options?.onError) options.onError(snapshot.error);
                else console.error("Agent queue subscription failed", snapshot.error);
              }
              return;
            }
            lastReportedError = null;
            if (snapshot.status !== "ready" || !snapshot.data || snapshot.data === lastDelivered) {
              return;
            }
            lastDelivered = snapshot.data;
            listener({ held: snapshot.data.meta.held, items: [...snapshot.data.items] });
          };
          const release = own(() => closable(store.subscribe(deliver)));
          deliver();
          return () => {
            void release();
          };
        },
      },
      providerSubagents: createProviderSubagentsHandle({
        client: daemonClient,
        parentAgentId: id,
        own,
      }),
      get workspaceId() {
        return current?.workspaceId ?? null;
      },
      get cwd() {
        return current?.cwd ?? null;
      },
      get status() {
        return current?.status ?? null;
      },
      get capabilities() {
        return current?.capabilities ?? null;
      },
      get availableModes() {
        return current?.availableModes ?? null;
      },
      get pendingPermissions() {
        return current?.pendingPermissions ?? null;
      },
      get activeTurn() {
        return current?.activeTurn ?? null;
      },
      get lastUsage() {
        return current?.lastUsage ?? null;
      },
      get lastError() {
        return current?.lastError ?? null;
      },
      get features() {
        return current?.features ?? null;
      },
      get options() {
        return current?.options ?? null;
      },
      get controls() {
        return current?.controls ?? null;
      },
      get metadata() {
        return current?.metadata ?? null;
      },
      get runtimeInfo() {
        return current?.runtimeInfo ?? null;
      },
      get archivedAt() {
        return current?.archivedAt ?? null;
      },
      get provider() {
        return current?.provider ?? null;
      },
      get title() {
        return current?.title ?? null;
      },
      get labels() {
        return current?.labels ?? null;
      },
      get model() {
        return current?.model ?? null;
      },
      get currentModeId() {
        return current?.currentModeId ?? null;
      },
      get thinkingOptionId() {
        return current?.thinkingOptionId ?? null;
      },
      get effectiveThinkingOptionId() {
        return current?.effectiveThinkingOptionId ?? null;
      },
      get requiresAttention() {
        return current ? (current.requiresAttention ?? false) : null;
      },
      get attentionReason() {
        return current?.attentionReason ?? null;
      },
      get attentionTimestamp() {
        return current?.attentionTimestamp ?? null;
      },
      get sessionMetrics() {
        return current?.sessionMetrics ?? null;
      },
      get createdAt() {
        return current?.createdAt ?? null;
      },
      get updatedAt() {
        return current?.updatedAt ?? null;
      },
      get lastUserMessageAt() {
        return current?.lastUserMessageAt ?? null;
      },
      get background() {
        return current ? (current.background ?? false) : null;
      },
      current: () => current,
      refresh: async (requestId) => {
        const result = await daemonClient.fetchAgent({ agentId: id, requestId });
        current = result?.agent ?? null;
        return result;
      },
      reload: async (options) => {
        await daemonClient.refreshAgent(id, options?.requestId);
        const result = await daemonClient.fetchAgent({ agentId: id });
        current = result?.agent ?? null;
        return result;
      },
      send: async (text, options) => {
        await daemonClient.sendAgentMessage(id, text, toSendMessageOptions(options));
      },
      setOptions: async (patch) => {
        await daemonClient.setAgentOptions(id, patch);
      },
      setMetadata: async (patch) => {
        const metadata = await daemonClient.setAgentMetadata(id, patch);
        if (current) current = { ...current, metadata };
      },
      respondToPermission: async ({ requestId, response, wait, timeoutMs }) => {
        if (!wait) {
          await daemonClient.respondToPermission(id, requestId, response);
          return;
        }
        daemonClient.assertPermissionConfirmationSupported();
        await daemonClient.respondToPermissionAndWait(id, requestId, response, timeoutMs);
      },
      cancel: async (options) => {
        const result = await daemonClient.cancelAgentRun(id, toRequestOptions(options));
        if (result.agent) current = result.agent;
      },
      delete: async (options) => {
        await daemonClient.deleteAgent(id, toRequestOptions(options));
        current = null;
      },
      unarchive: async (options) => {
        await daemonClient.unarchiveAgent(id, toRequestOptions(options));
        if (current) current = { ...current, archivedAt: null };
      },
      clearAttention: async (options) => {
        const { agents } = await daemonClient.clearAgentAttentionWithSnapshots(
          id,
          toRequestOptions(options),
        );
        const cleared = agents.find((snapshot) => snapshot.id === id);
        if (cleared) {
          current = cleared;
        } else if (current) {
          current = {
            ...current,
            requiresAttention: false,
            attentionReason: null,
            attentionTimestamp: null,
          };
        }
      },
      update: async ({ title, labels }, options) => {
        await daemonClient.updateAgent(id, { name: title, labels }, toRequestOptions(options));
        await readBackSnapshot(options);
      },
      applyConfig: async ({ model, ...patch }, options) => {
        const notice = await daemonClient.applyAgentConfig(
          id,
          { ...patch, ...(model !== undefined ? { modelId: model } : {}) },
          { ...toRequestOptions(options), expectedProvider: options?.expectedProvider },
        );
        await readBackSnapshot(options);
        return { notice };
      },
      rewind: async ({ messageId, mode, ...options }) => {
        await daemonClient.rewindAgent(id, messageId, mode, toRequestOptions(options));
      },
      buildForkContext: async ({ boundaryCursor, boundaryMessageId, ...options } = {}) => {
        const result = await daemonClient.buildAgentForkContext(id, {
          boundaryCursor,
          boundaryMessageId,
          ...toRequestOptions(options),
        });
        return {
          attachment: result.attachment,
          itemCount: result.itemCount,
          boundaryMessageId: result.boundaryMessageId,
          boundaryCursor: result.boundaryCursor ?? null,
        };
      },
      switchProvider: async ({ activeTurnBehavior, requestId, timeoutMs, ...target }) => {
        try {
          const switched = await daemonClient.switchAgentProvider(
            id,
            { ...toProviderSwitchTarget(target), activeTurnBehavior },
            toRequestOptions({ requestId, timeoutMs }),
          );
          current = switched.agent;
          return switched;
        } catch (error) {
          if (error instanceof AgentProviderSwitchError && error.agent) current = error.agent;
          throw error;
        }
      },
      run: async (text, options) => {
        const { timeoutMs, ...sendOptions } = options ?? {};
        await daemonClient.sendAgentMessage(id, text, toSendMessageOptions(sendOptions));
        const result = await daemonClient.waitForFinish(
          id,
          timeoutMs ?? DEFAULT_WAIT_FOR_FINISH_MS,
        );
        if (result.final) {
          current = result.final;
        }
        return result;
      },
      waitForFinish: async (timeoutMs) => {
        const result = await daemonClient.waitForFinish(
          id,
          timeoutMs ?? DEFAULT_WAIT_FOR_FINISH_MS,
        );
        if (result.final) {
          current = result.final;
        }
        return result;
      },
      commands: (options) => daemonClient.listCommands({ agentId: id, ...options }),
      archive: async () => {
        const result = await daemonClient.archiveAgent(id);
        if (current) {
          current = { ...current, archivedAt: result.archivedAt };
        }
        return result;
      },
      detach: async () => {
        await daemonClient.detachAgent(id);
      },
      subscribe: (handler) =>
        listen((update) => {
          if (update.kind === "upsert" && update.agent.id === id) {
            current = update.agent;
            handler(update);
          }
          if (update.kind === "remove" && update.agentId === id) {
            handler(update);
          }
        }),
    };

    return handle;
  };
}

async function openWorkspace(
  daemonClient: DaemonClient,
  createWorkspaceHandle: WorkspaceHandleFactory,
  input: string | RamblaWorkspaceOpenOptions,
  requestId?: string,
): Promise<RamblaWorkspaceHandle> {
  const options = typeof input === "string" ? { cwd: input, requestId } : input;
  const result = await daemonClient.openProject(options.cwd, options.requestId);
  if (result.error || !result.workspace) {
    throw new Error(result.error ?? `The daemon did not open a workspace for ${options.cwd}`);
  }
  return createWorkspaceHandle(result.workspace);
}

function archiveWorkspace(
  daemonClient: DaemonClient,
  workspaceId: string,
  options: RamblaWorkspaceArchiveOptions | string | undefined,
): Promise<RamblaWorkspaceArchiveResult> {
  // COMPAT(workspaceArchiveWarnings): added in v0.22.0, remove after 2027-06-15. A string is the
  // deprecated positional request id.
  const resolved = typeof options === "string" ? { requestId: options } : (options ?? {});
  return daemonClient.archiveWorkspace(workspaceId, resolved.requestId, { force: resolved.force });
}

function resolveWorkspaceId(workspace: string | RamblaWorkspaceHandle): string {
  return typeof workspace === "string" ? workspace : workspace.id;
}

function foreignParentHandle(
  parent: RamblaAgentCreateOptions["parent"],
  serverId: string | undefined,
): RamblaAgentHandle | null {
  if (!parent || typeof parent === "string" || !("address" in parent)) return null;
  return parent.address.serverId === serverId ? null : parent;
}

// A host inherits background from a caller it can see. A parent on another host is invisible to
// it, so a handle passes its own value on. A bare foreign address can't; pass background then.
async function inheritParentBackground(
  options: RamblaAgentCreateOptions,
  parent: RamblaAgentHandle,
): Promise<RamblaAgentCreateOptions> {
  const snapshot = parent.current() ?? (await parent.refresh())?.agent;
  return snapshot?.background ? { ...options, background: true } : options;
}

function encodeParent(
  parent: string | AgentAddress | RamblaAgentHandle,
  serverId?: string,
): Pick<CreateAgentRequestOptions, "callerAgentId" | "labels"> {
  if (typeof parent === "string") return { callerAgentId: parent };
  const address = "address" in parent ? parent.address : parent;
  if (!serverId) throw new Error("Connect to a host before creating a child");
  return address.serverId === serverId
    ? { callerAgentId: address.agentId, labels: parentAddressLabels(address) }
    : { labels: parentAddressLabels(address) };
}

async function listProviderUsage(
  daemonClient: DaemonClient,
  options?: RamblaProviderUsageOptions,
): Promise<RamblaProviderUsageResult> {
  daemonClient.ensureConnected();
  // COMPAT(providerUsageList): added in v0.1.98, remove after 2027-02-28 once daemon floor >= v0.1.98.
  if (daemonClient.hostFeatures()?.providerUsageList !== true) {
    throw new Error("Update the host to list provider usage.");
  }
  return daemonClient.listProviderUsage(options);
}

async function waitForProvidersReady(
  daemonClient: DaemonClient,
  observation: ReturnType<DaemonClient["observeEvents"]>,
  signal: AbortSignal,
  options: RamblaProviderWaitOptions = {},
): Promise<RamblaProviderSnapshotResult> {
  const { timeoutMs = 60_000, ...snapshotOptions } = options;

  try {
    await observation.ready;
    if (signal.aborted) throw new Error("Rambla API is disposed");
    return await new Promise<RamblaProviderSnapshotResult>((resolve, reject) => {
      let settled = false;
      let requestId: string | null = null;
      let snapshotCwd: string | undefined;
      const pendingUpdates = new Map<string | undefined, RamblaProviderSnapshotUpdate>();
      let latestEntries: RamblaProviderSnapshotResult["entries"] = [];

      const cleanup = () => {
        clearTimeout(timeout);
        unsubscribe();
        signal.removeEventListener("abort", abort);
      };
      const finish = (snapshot: RamblaProviderSnapshotResult) => {
        if (settled) return;
        settled = true;
        cleanup();
        resolve(snapshot);
      };
      const fail = (error: unknown) => {
        if (settled) return;
        settled = true;
        cleanup();
        reject(error instanceof Error ? error : new Error(String(error)));
      };
      const updateMatches = (update: RamblaProviderSnapshotUpdate) => update.cwd === snapshotCwd;

      const unsubscribe = observation.subscribe({
        snapshot: () => {},
        update: (message) => {
          if (message.type !== "providers_snapshot_update") return;
          const update = message.payload;
          if (!requestId) {
            pendingUpdates.set(update.cwd, update);
            return;
          }
          if (!updateMatches(update)) return;
          latestEntries = update.entries;
          if (update.entries.some((entry) => entry.status === "loading")) return;
          finish({ ...update, requestId });
        },
      });
      const abort = () => fail(new Error("Rambla API is disposed"));
      signal.addEventListener("abort", abort, { once: true });

      const timeout = setTimeout(() => {
        const loading = latestEntries
          .filter((entry) => entry.status === "loading")
          .map((entry) => entry.provider)
          .join(", ");
        fail(
          new Error(
            loading
              ? `Timed out waiting for providers: ${loading}`
              : "Timed out waiting for provider discovery",
          ),
        );
      }, timeoutMs);

      void daemonClient
        .getProvidersSnapshot(snapshotOptions)
        .then((snapshot) => {
          requestId = snapshot.requestId;
          snapshotCwd = snapshot.cwd;
          latestEntries = snapshot.entries;
          if (!snapshot.entries.some((entry) => entry.status === "loading")) {
            finish(snapshot);
            return;
          }
          const pendingUpdate = pendingUpdates.get(snapshotCwd);
          if (pendingUpdate && !pendingUpdate.entries.some((entry) => entry.status === "loading")) {
            finish({ ...pendingUpdate, requestId });
          }
          return undefined;
        })
        .catch(fail);
    });
  } finally {
    await observation.release();
  }
}

function createGeneratedClientId(): string {
  const randomId =
    typeof globalThis.crypto?.randomUUID === "function"
      ? globalThis.crypto.randomUUID()
      : Math.random().toString(36).slice(2);
  return `rambla-sdk-${randomId}`;
}

export type { DiffCompare, DiffState, DiffEntry, ResolvedShas } from "./diff/index.js";
