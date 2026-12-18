import type { AgentSessionConfig, McpServerConfig } from "./agent-sdk-types.js";

export const RAMBLA_MCP_SERVER_NAME = "rambla";
const RAMBLA_MCP_PATHNAMES = new Set(["/_internal/mcp/agents", "/mcp/agents"]);

export function hasInternalRamblaMcpServer(config: AgentSessionConfig): boolean {
  const ramblaServer = config.mcpServers?.[RAMBLA_MCP_SERVER_NAME];
  return ramblaServer !== undefined && isInternalRamblaMcpServer(ramblaServer);
}

export function stripInternalRamblaMcpServer(config: AgentSessionConfig): AgentSessionConfig {
  const mcpServers = config.mcpServers;
  if (!mcpServers) {
    return config;
  }

  const ramblaServer = mcpServers[RAMBLA_MCP_SERVER_NAME];
  if (!ramblaServer || !isInternalRamblaMcpServer(ramblaServer)) {
    return config;
  }

  const nextMcpServers = { ...mcpServers };
  delete nextMcpServers[RAMBLA_MCP_SERVER_NAME];

  const next = { ...config };
  if (Object.keys(nextMcpServers).length > 0) {
    next.mcpServers = nextMcpServers;
  } else {
    delete next.mcpServers;
  }
  return next;
}

export function withRuntimeRamblaMcpServer(params: {
  config: AgentSessionConfig;
  mcpBaseUrl: string | null;
  /**
   * Per-agent capability token authenticating the injected connection to the
   * daemon's `/_internal/mcp/agents` endpoint and binding the caller identity server-side.
   */
  mcpAuthToken: string | null;
}): AgentSessionConfig {
  const storedConfig = stripInternalRamblaMcpServer(params.config);
  if (!params.mcpBaseUrl || storedConfig.mcpServers?.[RAMBLA_MCP_SERVER_NAME]) {
    return storedConfig;
  }

  return {
    ...storedConfig,
    mcpServers: {
      [RAMBLA_MCP_SERVER_NAME]: {
        type: "http",
        url: params.mcpBaseUrl,
        ...(params.mcpAuthToken
          ? { headers: { Authorization: `Bearer ${params.mcpAuthToken}` } }
          : {}),
      },
      ...storedConfig.mcpServers,
    },
  };
}

function isInternalRamblaMcpServer(config: McpServerConfig): boolean {
  if (config.type !== "http" && config.type !== "sse") {
    return false;
  }

  try {
    return RAMBLA_MCP_PATHNAMES.has(new URL(config.url).pathname);
  } catch {
    return false;
  }
}
