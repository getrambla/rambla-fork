import { contextBridge, ipcRenderer, webUtils } from "electron";
import type { BrowserKeyboardPolicy } from "./features/browser-keyboard/index.js";
import type { HostTransportSpec } from "@getrambla/protocol/host-target";
import type { RamblaInternalLinkTarget } from "@getrambla/protocol/internal-link";
import type { BrowserProxyStatusSnapshot } from "./features/browser-proxy/index.js";
import type { DesktopWindowChromeMode } from "./window/chrome.js";

// This preload runs in Electron's sandbox and is tsc-compiled (not bundled), so it MUST
// NOT emit any runtime module load other than "electron" — a require() of a local or
// third-party module throws and aborts the preload before exposeInMainWorld runs, leaving
// window.ramblaDesktop undefined (the 0.1.108 regression, #2103). Keep this literal in sync
// with RAMBLA_BROWSER_PROFILE_PARTITION in features/browser-profile.ts; preload-sandbox.test.ts
// guards both the no-local-import rule and this drift. Type-only imports are fine (erased at emit).
const RAMBLA_BROWSER_PROFILE_PARTITION = "persist:rambla-browser";

// Let BrowserWindow.backgroundColor (already initialized from window-chrome.json)
// shine through before React mounts, instead of index.html's prefers-color-scheme
// #000000 rule flashing over non-black dark themes such as Claude (#1f1f1e).
function clearPreMountDocumentBackground(): void {
  if (typeof document === "undefined" || window.top !== window) {
    return;
  }
  const apply = () => {
    if (document.getElementById("rambla-startup-chrome-bg")) {
      return;
    }
    const style = document.createElement("style");
    style.id = "rambla-startup-chrome-bg";
    style.textContent = "html, body { background-color: transparent !important; }";
    (document.head ?? document.documentElement)?.appendChild(style);
  };
  if (document.documentElement) {
    apply();
  } else {
    document.addEventListener("DOMContentLoaded", apply, { once: true });
  }
}

clearPreMountDocumentBackground();

type EventHandler = (payload: unknown) => void;

function readArgValue(prefix: string): string | undefined {
  return process.argv.find((argument) => argument.startsWith(prefix))?.slice(prefix.length);
}

function readWindowChromeMode(): DesktopWindowChromeMode {
  const prefix = "--rambla-window-chrome-mode=";
  const value = process.argv.find((argument) => argument.startsWith(prefix))?.slice(prefix.length);
  if (value === "native-mac" || value === "custom-windows" || value === "custom-linux") {
    return value;
  }
  // COMPAT(windowChromeMode): added in v0.5.3; remove after 2026-11-25.
  if (process.platform === "darwin") return "native-mac";
  return process.platform === "linux" ? "custom-linux" : "custom-windows";
}

interface AttachedBrowserRegistration {
  partition: string;
  browserId: string;
  serverId: string;
  workspaceId: string;
  webContentsId: number;
}

contextBridge.exposeInMainWorld("ramblaDesktop", {
  platform: process.platform,
  deviceName: readArgValue("--rambla-device-name="),
  osVersion: readArgValue("--rambla-os-version="),
  windowChromeMode: readWindowChromeMode(),
  browserHostLabel: readArgValue("--rambla-browser-host-label="),
  browserHostInstanceId: readArgValue("--rambla-browser-host-instance-id="),
  invoke: (command: string, args?: Record<string, unknown>) =>
    ipcRenderer.invoke("rambla:invoke", command, args),
  getPendingOpenProject: () =>
    ipcRenderer.invoke("rambla:get-pending-open-project") as Promise<string | null>,
  agentNavigation: {
    ready: () =>
      ipcRenderer.invoke(
        "rambla:agent-navigation:ready",
      ) as Promise<RamblaInternalLinkTarget | null>,
  },
  events: {
    on: (event: string, handler: EventHandler): Promise<() => void> => {
      const listener = (_ipcEvent: Electron.IpcRendererEvent, payload: unknown) => {
        handler(payload);
      };
      ipcRenderer.on(`rambla:event:${event}`, listener);
      return Promise.resolve(() => {
        ipcRenderer.removeListener(`rambla:event:${event}`, listener);
      });
    },
  },
  window: {
    openNew: (options?: { pendingOpenProjectPath?: string | null }) =>
      ipcRenderer.invoke("rambla:window:openNew", options),
    getCurrentWindow: () => ({
      minimize: () => ipcRenderer.invoke("rambla:window:minimize"),
      close: () => ipcRenderer.invoke("rambla:window:close"),
      toggleMaximize: () => ipcRenderer.invoke("rambla:window:toggleMaximize"),
      isMaximized: () => ipcRenderer.invoke("rambla:window:isMaximized"),
      setFullscreen: (fullscreen: boolean) =>
        ipcRenderer.invoke("rambla:window:setFullscreen", fullscreen),
      isFullscreen: () => ipcRenderer.invoke("rambla:window:isFullscreen"),
      updateChrome: (update: {
        backgroundColor?: string;
        appearance?: "light" | "dark" | "system";
        darkBackgroundColor?: string;
        lightBackgroundColor?: string;
        trafficLightOffsetY?: number;
      }) => ipcRenderer.invoke("rambla:window:updateChrome", update),
      onResized: (handler: EventHandler): (() => void) => {
        const listener = (_ipcEvent: Electron.IpcRendererEvent, payload: unknown) => {
          handler(payload);
        };
        ipcRenderer.on("rambla:window:resized", listener);
        return () => {
          ipcRenderer.removeListener("rambla:window:resized", listener);
        };
      },
      setBadgeCount: (count?: number) => ipcRenderer.invoke("rambla:window:setBadgeCount", count),
    }),
  },
  dialog: {
    ask: (message: string, options?: Record<string, unknown>) =>
      ipcRenderer.invoke("rambla:dialog:ask", message, options),
    askWithCheckbox: (message: string, options: Record<string, unknown>) =>
      ipcRenderer.invoke("rambla:dialog:askWithCheckbox", message, options),
    open: (options?: Record<string, unknown>) => ipcRenderer.invoke("rambla:dialog:open", options),
  },
  notification: {
    isSupported: () => ipcRenderer.invoke("rambla:notification:isSupported"),
    sendNotification: (payload: { title: string; body?: string; data?: Record<string, unknown> }) =>
      ipcRenderer.invoke("rambla:notification:send", payload),
  },
  opener: {
    openUrl: (url: string) => ipcRenderer.invoke("rambla:opener:openUrl", url),
    listAllowedProtocols: () =>
      ipcRenderer.invoke("rambla:opener:listAllowedProtocols") as Promise<string[]>,
    resetAllowedProtocols: () =>
      ipcRenderer.invoke("rambla:opener:resetAllowedProtocols") as Promise<void>,
  },
  editor: {
    listTargets: (input?: { workspacePath?: string }) =>
      ipcRenderer.invoke("rambla:editor:listTargets", input),
    openTarget: (input: {
      editorId: string;
      workspacePath: string;
      filePath?: string;
      line?: number;
      column?: number;
    }) => ipcRenderer.invoke("rambla:editor:openTarget", input),
    openDefaultApp: (input: { path: string }) =>
      ipcRenderer.invoke("rambla:editor:openDefaultApp", input),
  },
  webUtils: {
    getPathForFile: (file: File) => webUtils.getPathForFile(file),
  },
  menu: {
    showContextMenu: (input?: Record<string, unknown>) =>
      ipcRenderer.invoke("rambla:menu:showContextMenu", input),
    setCapturingShortcut: (capturing: boolean) =>
      ipcRenderer.invoke("rambla:menu:set-capturing-shortcut", capturing),
    reportEditCommand: (requestId: string, handled: boolean) =>
      ipcRenderer.invoke("rambla:menu:edit-command-handled", { requestId, handled }),
  },
  browser: {
    setShortcutPolicy: (input: BrowserKeyboardPolicy) =>
      ipcRenderer.invoke("rambla:browser:set-shortcut-policy", input),
    profilePartition: RAMBLA_BROWSER_PROFILE_PARTITION,
    listProfiles: () => ipcRenderer.invoke("rambla:browser:list-profiles"),
    createProfile: (input: unknown) => ipcRenderer.invoke("rambla:browser:create-profile", input),
    renameProfile: (input: unknown) => ipcRenderer.invoke("rambla:browser:rename-profile", input),
    removeProfile: (input: unknown) => ipcRenderer.invoke("rambla:browser:remove-profile", input),
    registerAttachedBrowser: (input: AttachedBrowserRegistration) =>
      ipcRenderer.invoke("rambla:browser:register-attached", input),
    unregisterWorkspaceBrowser: (browserId: string) =>
      ipcRenderer.invoke("rambla:browser:unregister-workspace-browser", browserId),
    setWorkspaceActiveBrowser: (input: {
      serverId: string;
      workspaceId: string;
      browserId: string | null;
    }) => ipcRenderer.invoke("rambla:browser:set-workspace-active-browser", input),
    focus: (browserId: string) => ipcRenderer.invoke("rambla:browser:focus", browserId),
    openDevTools: (browserId: string) =>
      ipcRenderer.invoke("rambla:browser:open-devtools", browserId),
    clearProfile: (input?: {
      slug?: string;
      legacyBrowserIds?: string[];
      hostServerIds?: string[];
    }) => ipcRenderer.invoke("rambla:browser:clear-profile", input),
    ensureHostProxy: (input: {
      serverId: string;
      target: HostTransportSpec;
      profileSlug?: string;
      forceReconnect?: boolean;
    }) =>
      ipcRenderer.invoke(
        "rambla:browser-proxy:ensure-host",
        input,
      ) as Promise<BrowserProxyStatusSnapshot>,
    updateHostProxyTarget: (input: { serverId: string; target: HostTransportSpec }) =>
      ipcRenderer.invoke("rambla:browser-proxy:update-target", input),
    getHostProxyStatus: (serverId: string) =>
      ipcRenderer.invoke(
        "rambla:browser-proxy:get-status",
        serverId,
      ) as Promise<BrowserProxyStatusSnapshot | null>,
    releaseHostProxy: (serverId: string) =>
      ipcRenderer.invoke("rambla:browser-proxy:release-host", serverId),
    deliverProxyTicket: (input: { requestId: string; ticket?: string; error?: string }) =>
      ipcRenderer.invoke("rambla:browser-proxy:deliver-ticket", input),
    executeAutomationCommand: (
      request: Record<string, unknown>,
      context: { serverId: string; uploadRoot: string | null },
    ) => ipcRenderer.invoke("rambla:browser:execute-automation-command", request, context),
    acknowledgeFocusGuard: (input: { token: string; composing: boolean }) =>
      ipcRenderer.send("rambla:browser:focus-guard-ready", input),
    captureElement: (
      browserId: string,
      rect: { x: number; y: number; width: number; height: number },
    ) => ipcRenderer.invoke("rambla:browser:capture-element", browserId, rect),
    copyElement: (payload: { text?: string; imageDataUrl?: string }) =>
      ipcRenderer.invoke("rambla:browser:copy-element", payload),
  },
});
