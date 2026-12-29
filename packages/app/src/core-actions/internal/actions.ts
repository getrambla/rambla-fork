import type { ActionContext } from "@/actions";
import { GIT_COMMANDS } from "@/git/commands";

interface CoreActionDefinition {
  id: string;
  title: string;
  context?: ActionContext;
}

/**
 * Every action Rambla itself registers. A shortcut, a Command Center row or a
 * button dispatches one of these ids; a mounted surface attaches the handler,
 * and the app shell supplies the `run` for the ones no surface owns.
 */
export const CORE_ACTIONS: readonly CoreActionDefinition[] = [
  // App shell
  { id: "rambla.project.open", title: "Open project" },
  { id: "rambla.workspace.new", title: "New workspace" },
  { id: "rambla.command-center.toggle", title: "Toggle command center" },
  { id: "rambla.command-center.files", title: "Search files" },
  { id: "rambla.command-center.archived", title: "Show archived" },
  { id: "rambla.shortcuts-dialog.toggle", title: "Show keyboard shortcuts" },
  { id: "rambla.settings.toggle", title: "Toggle settings" },
  { id: "rambla.theme.cycle", title: "Cycle theme" },
  { id: "rambla.sidebar.toggle.left", title: "Toggle left sidebar" },
  { id: "rambla.sidebar.toggle.right", title: "Toggle right sidebar", context: "workspace" },
  { id: "rambla.sidebar.toggle.both", title: "Toggle both sidebars" },
  { id: "rambla.workspace.navigate.index", title: "Jump to workspace" },
  { id: "rambla.workspace.previous", title: "Previous workspace" },
  { id: "rambla.workspace.next", title: "Next workspace" },
  { id: "rambla.workspace.switcher.next", title: "Switch to recent workspace" },
  { id: "rambla.workspace.switcher.previous", title: "Switch to recent workspace (reverse)" },
  { id: "rambla.workspace.project.pick", title: "Switch project" },

  // Workspace
  { id: "rambla.workspace.archive", title: "Archive workspace", context: "workspace" },
  { id: "rambla.workspace.archive.undo", title: "Undo archive workspace" },
  { id: "rambla.workspace.pin", title: "Pin chat", context: "workspace" },
  { id: "rambla.workspace.rename", title: "Rename workspace", context: "workspace" },
  { id: "rambla.workspace.setup.show", title: "Show setup", context: "workspace" },
  { id: "rambla.workspace.focus.toggle", title: "Toggle focus mode", context: "workspace" },

  // Git, on the workspace's checkout
  ...GIT_COMMANDS.map(({ id, title }) => ({ id, title, context: "workspace" as const })),

  // Tabs
  { id: "rambla.workspace.tab.menu.open", title: "New tab", context: "workspace" },
  { id: "rambla.workspace.tab.target.agent", title: "New agent", context: "workspace" },
  { id: "rambla.workspace.tab.target.browser", title: "New browser", context: "workspace" },
  { id: "rambla.workspace.tab.target.changes", title: "Changes", context: "workspace" },
  { id: "rambla.workspace.tab.target.files", title: "Files", context: "workspace" },
  { id: "rambla.workspace.terminal.new", title: "New terminal", context: "workspace" },
  { id: "rambla.workspace.tab.close-current", title: "Close current tab", context: "workspace" },
  { id: "rambla.workspace.tab.reopen-closed", title: "Reopen closed tab", context: "workspace" },
  { id: "rambla.workspace.tab.navigate.index", title: "Jump to tab", context: "workspace" },
  { id: "rambla.workspace.tab.previous", title: "Previous tab", context: "workspace" },
  { id: "rambla.workspace.tab.next", title: "Next tab", context: "workspace" },
  { id: "rambla.workspace.tab.open.changes", title: "Open changes", context: "workspace" },
  { id: "rambla.workspace.tab.open.files", title: "Open files", context: "workspace" },
  {
    id: "rambla.workspace.tab.open.pull-request",
    title: "Open pull request",
    context: "workspace",
  },
  {
    id: "rambla.workspace.tab.open.pull-request.side-pane",
    title: "Open pull request in side pane",
    context: "workspace",
  },
  {
    id: "rambla.workspace.tab.open.pull-request.focused-pane",
    title: "Open pull request in focused pane",
    context: "workspace",
  },
  { id: "rambla.workspace.tab.rename-current", title: "Rename tab", context: "workspace" },
  { id: "rambla.workspace.tab.reload-current", title: "Reload agent", context: "workspace" },
  {
    id: "rambla.workspace.tab.copy-resume-command",
    title: "Copy resume command",
    context: "workspace",
  },
  { id: "rambla.workspace.tab.copy-id", title: "Copy id", context: "workspace" },
  { id: "rambla.workspace.tab.copy-file-path", title: "Copy file path", context: "workspace" },
  { id: "rambla.workspace.tab.reveal-in-files", title: "Reveal in files", context: "workspace" },
  { id: "rambla.workspace.tab.close-left", title: "Close tabs to the left", context: "workspace" },
  {
    id: "rambla.workspace.tab.close-right",
    title: "Close tabs to the right",
    context: "workspace",
  },
  { id: "rambla.workspace.tab.close-others", title: "Close other tabs", context: "workspace" },

  // Panes
  { id: "rambla.workspace.pane.split.right", title: "Split pane right", context: "workspace" },
  { id: "rambla.workspace.pane.split.down", title: "Split pane down", context: "workspace" },
  { id: "rambla.workspace.pane.focus.left", title: "Focus pane left", context: "workspace" },
  { id: "rambla.workspace.pane.focus.right", title: "Focus pane right", context: "workspace" },
  { id: "rambla.workspace.pane.focus.up", title: "Focus pane up", context: "workspace" },
  { id: "rambla.workspace.pane.focus.down", title: "Focus pane down", context: "workspace" },
  { id: "rambla.workspace.pane.move-tab.left", title: "Move tab left", context: "workspace" },
  { id: "rambla.workspace.pane.move-tab.right", title: "Move tab right", context: "workspace" },
  { id: "rambla.workspace.pane.move-tab.up", title: "Move tab up", context: "workspace" },
  { id: "rambla.workspace.pane.move-tab.down", title: "Move tab down", context: "workspace" },
  {
    id: "rambla.workspace.pane.maximize.toggle",
    title: "Toggle maximize pane",
    context: "workspace",
  },
  { id: "rambla.workspace.pane.close", title: "Close pane", context: "workspace" },

  // Composer
  { id: "rambla.agent.interrupt", title: "Interrupt agent", context: "agent" },
  { id: "rambla.message-input.focus", title: "Focus message input", context: "agent" },
  { id: "rambla.message-input.model-toggle", title: "Toggle model picker", context: "agent" },
  { id: "rambla.message-input.effort-cycle", title: "Cycle effort", context: "agent" },
  { id: "rambla.message-input.mode-cycle", title: "Cycle agent mode", context: "agent" },
  { id: "rambla.message-input.voice-toggle", title: "Toggle voice mode", context: "agent" },
  { id: "rambla.message-input.voice-mute-toggle", title: "Mute voice mode", context: "agent" },
  { id: "rambla.message-input.dictation-toggle", title: "Start/stop dictation", context: "agent" },
  { id: "rambla.message-input.dictation-confirm", title: "Confirm dictation", context: "agent" },
];
