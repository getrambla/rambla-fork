import type { DaemonRequestOptions } from "../daemon-client.js";

/** Request controls for one call to the host. */
export interface RamblaRequestOptions {
  requestId?: string;
  /** How long to wait for the host to answer. */
  timeoutMs?: number;
}

export function toRequestOptions(options: RamblaRequestOptions | undefined): DaemonRequestOptions {
  return { requestId: options?.requestId, timeout: options?.timeoutMs };
}
