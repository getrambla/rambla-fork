---
title: CLI commands
description: Complete reference for Rambla CLI commands, flags, defaults, and global options.
nav: CLI commands
order: 70
category: References
---

# CLI commands

Complete reference for Rambla CLI commands, subcommands, flags, and defaults. See [The CLI](/docs/cli) for target resolution, output formatting, and multi-agent scripting patterns.

## Agents {#agents}

:::entry[`rambla run <prompt>` — Create and start an agent {#rambla-run}]
Alias: `rambla agent run <prompt>`. Creates an agent with an initial task and waits for completion by default.

| Flag                                | Description                                                                                                                 |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `--provider <provider>`             | Agent provider, or `provider/model` (for example `codex` or `codex/gpt-5.4`).                                               |
| `--model <model>`                   | Model ID to use for the run.                                                                                                |
| `--thinking <id>`                   | Thinking option ID. List valid IDs with `rambla provider models <provider> --thinking`.                                     |
| `--mode <mode>`                     | Provider-specific operational mode (for example `plan`, `default`, `bypass`).                                               |
| `--title <title>`                   | Assign a display title to the agent.                                                                                        |
| `--no-wait`                         | Return immediately without waiting for completion.                                                                          |
| `--workspace <id>`                  | Run in an existing workspace. Cannot be combined with `--new-workspace`.                                                    |
| `--new-workspace <local\|worktree>` | Explicitly create a separate `local` or `worktree` workspace for the run.                                                   |
| `--worktree-mode <mode>`            | Worktree mode: `branch-off`, `checkout-branch`, or `checkout-pr`. Requires `--new-workspace worktree`.                      |
| `--worktree-slug <slug>`            | Managed worktree path slug. Requires `--new-workspace worktree`.                                                            |
| `--new-branch <name>`               | New branch name for `--worktree-mode branch-off`.                                                                           |
| `--base <ref>`                      | Base ref for `--worktree-mode branch-off`. A bare branch resolves remote-first; pass `refs/heads/<name>` for local commits. |
| `--branch <name>`                   | Existing branch for `--worktree-mode checkout-branch`.                                                                      |
| `--pr-number <n>`                   | Pull request or change request number for `--worktree-mode checkout-pr`.                                                    |
| `--forge <forge>`                   | Forge name for `--worktree-mode checkout-pr` when it cannot be inferred.                                                    |
| `--image <path>`                    | Attach an image file to the initial prompt (repeatable).                                                                    |
| `--cwd <path>`                      | Working directory. Defaults to the current directory.                                                                       |
| `--env <key=value>`                 | Set an environment variable for the agent process (repeatable).                                                             |
| `--label <key=value>`               | Add a label to the agent (repeatable).                                                                                      |
| `--wait-timeout <duration>`         | Maximum wait time (for example `30s`, `5m`, `1h`). Default: no limit.                                                       |
| `--output-schema <schema>`          | Return only JSON matching a schema file path or inline JSON schema object. Cannot be combined with `--no-wait`.             |

**Workspace placement order**: `--new-workspace` (cannot be combined with `--workspace`), then `--workspace <id>`, then the calling agent's workspace when `RAMBLA_AGENT_ID` is set (making the new agent its subagent), then `RAMBLA_WORKSPACE_ID`, and finally a new local workspace for `--cwd`.

```bash
rambla run --provider codex/gpt-5.4 "fix the flaky test"
rambla run --no-wait --workspace ws_123 "review the current diff"
rambla run --new-workspace worktree --worktree-mode branch-off --new-branch feat/auth --base origin/main "implement auth"
rambla run --output-schema schema.json "extract release notes"
```

:::

:::entry[`rambla ls` — List agents {#rambla-ls}]
Alias: `rambla agent ls`. Lists active, non-archived agents in active workspaces by default.

| Flag                  | Description                                                                       |
| --------------------- | --------------------------------------------------------------------------------- |
| `-a, --all`           | Include archived and background agents. Adds `BACKGROUND` and `ARCHIVED` columns. |
| `-g, --global`        | List agents across all directories and workspaces.                                |
| `--background`        | Include background agents and agents in background workspaces.                    |
| `--label <key=value>` | Filter by exact label match (repeatable).                                         |
| `--thinking <id>`     | Filter by thinking option ID.                                                     |

```bash
rambla ls
rambla ls -a -g --json
rambla ls --background --label team=core
```

:::

:::entry[`rambla send <id> [prompt]` — Send a message to an agent {#rambla-send}]
Alias: `rambla agent send <id> [prompt]`. Sends a follow-up prompt to an existing agent and waits up to 10 minutes for completion unless `--no-wait` is set. Provide exactly one of `[prompt]`, `--prompt`, or `--prompt-file`.

| Flag                                   | Description                                        |
| -------------------------------------- | -------------------------------------------------- |
| `--prompt <text>`                      | Provide the message inline as a flag.              |
| `--prompt-file <path>`                 | Read the message from a UTF-8 text file.           |
| `--image <path>`                       | Attach an image file to the message (repeatable).  |
| `--behavior <queue\|steer\|interrupt>` | Active-turn delivery mode. See defaults below.     |
| `--no-wait`                            | Return immediately without waiting for completion. |

**`--behavior` defaults**:

- When `RAMBLA_AGENT_ID` is set (agent sender): defaults to `steer`, which joins the running turn or falls back to `queue` if the provider cannot steer. Pass `queue` to wait for turn end, or `interrupt` to stop and replace the turn.
- From a human shell: defaults to `interrupt`. Pass `steer` to join the running turn (falls back to `interrupt` if the provider cannot steer), or `queue` to wait for turn end.

```bash
rambla send abc123 "now run the tests"
rambla send abc123 --behavior queue --no-wait "follow up after this turn"
rambla send abc123 --prompt-file review.md --image screenshot.png
```

:::

:::entry[`rambla attach <id>` — Stream live agent output {#rambla-attach}]
Alias: `rambla agent attach <id>`. Prints the agent's existing timeline and streams live updates until `Ctrl+C`. `<id>` accepts a full agent ID or unambiguous prefix. With `--json`, emits one JSON timeline item per line (NDJSON) and prints status notices to stderr.

```bash
rambla attach abc123
rambla attach abc123 --json
```

:::

:::entry[`rambla logs <id>` — View agent activity and timeline {#rambla-logs}]
Alias: `rambla agent logs <id>`. Displays the curated timeline for an agent. `<id>` accepts a full agent ID or unambiguous prefix.

| Flag              | Description                                                                                                |
| ----------------- | ---------------------------------------------------------------------------------------------------------- |
| `-f, --follow`    | Stream new timeline entries until `Ctrl+C`.                                                                |
| `--tail <n>`      | Show the last `n` entries. Defaults to `10` in follow mode; omitted in one-shot mode returns full history. |
| `--filter <type>` | Filter entries by `tools`, `text`, `errors`, `permissions`, or a timeline type substring.                  |
| `--since <time>`  | Show entries at or after a timestamp (for example `2026-01-01T00:00:00Z`).                                 |

With `--json`, one-shot mode returns `{ agentId, items }` and follow mode streams NDJSON.

```bash
rambla logs abc123 --tail 20
rambla logs abc123 -f --filter tools
```

:::

:::entry[`rambla wait <id>` — Wait for an agent to finish {#rambla-wait}]
Alias: `rambla agent wait <id>`. Blocks until the agent becomes idle, requests permission, errors, or reaches `--timeout`. Prints the last 5 activity items on `idle` or `timeout`.

| Flag                   | Description                                                                                         |
| ---------------------- | --------------------------------------------------------------------------------------------------- |
| `--timeout <duration>` | Maximum wait time in seconds or duration syntax (for example `60`, `30s`, `5m`). Default: no limit. |

```bash
rambla wait abc123
rambla wait abc123 --timeout 60
```

:::

:::entry[`rambla inspect <id>` — Inspect an agent {#rambla-inspect}]
Alias: `rambla agent inspect <id>`. Prints detailed agent metadata: ID, name, provider, model, thinking option, status, archive state, mode, `cwd`, timestamps, last token usage and cost, capabilities, available modes, pending permissions, worktree, and parent agent ID.

```bash
rambla inspect abc123
rambla inspect abc123 --json
```

:::

:::entry[`rambla stop [id]` — Interrupt a running agent {#rambla-stop}]
Alias: `rambla agent stop [id]`. Interrupts a running agent's active turn. Idle agents are a no-op. Requires `[id]`, `--all`, or `--cwd`.

| Flag           | Description                                                                  |
| -------------- | ---------------------------------------------------------------------------- |
| `--all`        | Interrupt all non-archived running agents on the host.                       |
| `--cwd <path>` | Interrupt all non-archived running agents in `<path>` or its subdirectories. |

```bash
rambla stop abc123
rambla stop --cwd ~/dev/my-app
rambla stop --all
```

:::

:::entry[`rambla archive <id>` — Archive an agent {#rambla-archive}]
Alias: `rambla agent archive <id>`. Soft-deletes an agent and removes it from active listings. `<id>` accepts an ID, prefix, or name. Fails with `AGENT_RUNNING` on a running agent unless `--force` is passed.

| Flag      | Description                                    |
| --------- | ---------------------------------------------- |
| `--force` | Interrupt a running agent before archiving it. |

```bash
rambla archive abc123
rambla archive abc123 --force
```

:::

:::entry[`rambla delete [id]` — Permanently delete an agent {#rambla-delete}]
Alias: `rambla agent delete [id]`. Interrupts running agents if needed and permanently removes them from daemon history. Requires `[id]`, `--all`, or `--cwd`.

| Flag           | Description                                                               |
| -------------- | ------------------------------------------------------------------------- |
| `--all`        | Delete all agents on the host, including archived agents.                 |
| `--cwd <path>` | Delete all agents (including archived) in `<path>` or its subdirectories. |

```bash
rambla delete abc123
rambla delete --cwd ~/dev/my-app
```

:::

:::entry[`rambla import <id>` — Import a provider session {#rambla-import}]
Alias: `rambla agent import <id>`. Imports an existing provider session or thread ID as a Rambla agent.

| Flag                    | Description                                                                         |
| ----------------------- | ----------------------------------------------------------------------------------- |
| `--provider <provider>` | Agent provider ID (required).                                                       |
| `--cwd <path>`          | Working directory for providers that require it. Defaults to the current directory. |
| `--label <key=value>`   | Add a label to the imported agent (repeatable).                                     |

```bash
rambla import --provider codex --cwd ~/dev/my-app thread_01abc
```

:::

:::entry[`rambla agent <open|mode|reload|detach|update>` — Advanced agent operations {#rambla-agent}]
Manages additional agent lifecycle actions. `rambla agent` also exposes subcommands for every top-level agent command (`ls`, `run`, `import`, `attach`, `logs`, `stop`, `delete`, `send`, `inspect`, `wait`, `archive`).

| Subcommand                      | Flags and behavior                                                                                                                                                                                     |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `rambla agent open <agent-id>`  | Open an existing agent in Rambla Desktop. `--server <server-id>` overrides the local daemon server ID.                                                                                                 |
| `rambla agent mode <id> [mode]` | Switch an agent's operational mode. Pass `--list` to display available modes instead of changing it.                                                                                                   |
| `rambla agent reload <id>`      | Restart the underlying provider process for an agent (accepts ID, prefix, or name).                                                                                                                    |
| `rambla agent detach <id>`      | Make a subagent independent without stopping or moving it (accepts ID, prefix, or name).                                                                                                               |
| `rambla agent update <id>`      | Update metadata (`--name <name>`, `--label <label>`, repeatable or comma-separated) or runtime thinking level (`--thinking <id>`). Do not combine `--thinking` with `--name` or `--label` in one call. |

```bash
rambla agent open abc123
rambla agent mode abc123 --list
rambla agent mode abc123 plan
rambla agent reload abc123
rambla agent detach abc123
rambla agent update abc123 --name "API refactor" --label area=api
rambla agent update abc123 --thinking high
```

:::

## Workspaces, projects, and scripts {#workspaces-projects-and-scripts}

:::entry[`rambla workspace <create|ls|rename|archive|setup>` — Manage workspaces {#rambla-workspace}]
Creates, lists, renames, sets up, and archives workspaces.

| Subcommand                                       | Description                                                                               |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------- |
| `rambla workspace create`                        | Create a workspace backed by a managed directory, local directory, or git worktree.       |
| `rambla workspace ls`                            | List active workspaces. Pass `--background` to include background workspaces.             |
| `rambla workspace rename <workspace-id> [title]` | Set a workspace title, or pass `--reset` to revert to the branch or directory name.       |
| `rambla workspace archive <workspace-id>`        | Archive a workspace and its sessions. Pass `--force` to proceed despite archive warnings. |
| `rambla workspace setup <workspace-id>`          | Allow and run workspace setup for a workspace.                                            |

**`workspace create` flags**:

| Flag                                     | Description                                                                                                                                        |
| ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--isolation <local\|worktree\|managed>` | Backing isolation. Defaults to `managed` when `--path`, `--project`, and worktree options are all omitted; required when any of them are provided. |
| `--path <path>`                          | Local directory or source git checkout (default: current directory). Forbidden with `--isolation managed`.                                         |
| `--project <id>`                         | Existing project ID to own the workspace. Forbidden with `--isolation managed`.                                                                    |
| `--title <title>`                        | User-visible workspace title.                                                                                                                      |
| `--mode <mode>`                          | Worktree mode: `branch-off` (default), `checkout-branch`, or `checkout-pr`. Requires `--isolation worktree`.                                       |
| `--worktree-slug <slug>`                 | Managed worktree path slug. Requires `--isolation worktree`.                                                                                       |
| `--new-branch <name>`                    | New branch name for `--mode branch-off`.                                                                                                           |
| `--base <ref>`                           | Base ref for `--mode branch-off`. A bare branch resolves remote-first; use `refs/heads/<name>` for local commits.                                  |
| `--branch <name>`                        | Existing branch for `--mode checkout-branch` (required in that mode).                                                                              |
| `--pr-number <n>`                        | Pull request or change request number for `--mode checkout-pr` (required in that mode).                                                            |
| `--forge <forge>`                        | Forge for `--mode checkout-pr` (defaults to the source checkout's forge).                                                                          |
| `--background`                           | Hide the workspace from default listings and the sidebar. Visibility is fixed at creation.                                                         |
| `--no-background`                        | Force a visible workspace instead of inheriting background visibility from a calling agent.                                                        |

```bash
rambla workspace create
rambla workspace create --isolation local --path ~/dev/my-app --title main
rambla workspace create --isolation worktree --path ~/dev/my-app --mode branch-off --new-branch feat/auth --base origin/main
rambla workspace ls --background
rambla workspace rename ws_123 "Auth rework"
rambla workspace archive ws_123
```

:::

:::entry[`rambla project <create|ls|rename|delete>` — Manage projects {#rambla-project}]
Registers and manages project roots on the selected daemon.

| Subcommand                                  | Flags and behavior                                                                                                                                                                                                    |
| ------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `rambla project create [path]`              | Register a directory as a project. Defaults to the current directory (pass a daemon-local path when using `--host`).                                                                                                  |
| `rambla project ls`                         | List projects known to the daemon.                                                                                                                                                                                    |
| `rambla project rename <project-id> [name]` | Set a custom project display name, or pass `--reset` to revert to the directory name.                                                                                                                                 |
| `rambla project delete <project-id>`        | Archive active workspaces, dispose Rambla-managed worktrees, and remove the project without deleting the project directory. Exits `1` with `PROJECT_REMOVE_BLOCKED` on workspace warnings unless `--force` is passed. |

```bash
rambla project create ~/dev/my-app
rambla project ls
rambla project rename prj_0123456789abcdef "My app"
rambla project delete prj_0123456789abcdef --force
```

:::

:::entry[`rambla clone <repo>` — Clone a repository into a workspace {#rambla-clone}]
Clones a GitHub `owner/repo` shorthand or full git remote URL into a target parent directory and registers it as a Rambla workspace.

| Flag                      | Description                                                 |
| ------------------------- | ----------------------------------------------------------- |
| `--dir <path>`            | Parent directory to clone into (required).                  |
| `--protocol <https\|ssh>` | Transport protocol for `owner/repo` shorthand repositories. |

```bash
rambla clone getrambla/rambla --dir ~/dev --protocol ssh
```

:::

:::entry[`rambla script <ls|start|stop>` — Manage workspace scripts {#rambla-script}]
Lists, starts, and stops scripts and services configured in a workspace's `rambla.json`.

| Subcommand                   | Description                                                                                                                      |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `rambla script ls`           | List configured scripts with lifecycle, supervised terminal ID, service port, local URL (`http://localhost:<port>`), and health. |
| `rambla script start <name>` | Start a configured script through Rambla's managed launcher.                                                                     |
| `rambla script stop <name>`  | Stop a running script through its supervised terminal.                                                                           |

**Shared selection flags**:

| Flag                         | Description                                                                  |
| ---------------------------- | ---------------------------------------------------------------------------- |
| `--cwd <path>`               | Workspace directory. Defaults to the current directory.                      |
| `--workspace <workspace-id>` | Explicit workspace ID (required when multiple workspaces share a directory). |

```bash
rambla script ls --workspace ws_123
rambla script start web
rambla script stop web
```

:::

:::entry[`rambla terminal <ls|create|kill|capture|send-keys>` — Manage workspace terminals {#rambla-terminal}]
Creates, lists, reads, drives, and kills workspace-scoped PTY terminals.

| Subcommand                                          | Flags and behavior                                                                                                                                                                    |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `rambla terminal ls`                                | List terminals. `--all` lists across all workspaces (conflicts with `--cwd` and `--workspace`); `--workspace <id>` filters by workspace; `--cwd <path>` filters by directory.         |
| `rambla terminal create`                            | Create a terminal. `--workspace <id>` sets the owning workspace; `--cwd <path>` sets the process directory (defaults to the workspace directory); `--name <name>` names the terminal. |
| `rambla terminal kill <terminal-id>`                | Kill a terminal by ID, ID prefix, or name.                                                                                                                                            |
| `rambla terminal capture <terminal-id>`             | Capture output lines. `--start <n>`, `--end <n>`, `-S, --scrollback` (start from beginning of scrollback), `--ansi` (preserve ANSI escape codes), `--json`.                           |
| `rambla terminal send-keys <terminal-id> <keys...>` | Send key tokens (`Enter`, `C-c`, `Up`, and so on) or text. `-l, --literal` sends raw text without interpreting special tokens; `--json`.                                              |

```bash
rambla terminal create --workspace ws_123 --name Development
rambla terminal send-keys term_1 -l "npm test"
rambla terminal send-keys term_1 Enter
rambla terminal capture term_1 --scrollback
rambla terminal kill term_1
```

:::

## Schedules and heartbeats {#schedules-and-heartbeats}

:::entry[`rambla schedule <create|ls|inspect|logs|pause|resume|run-once|update|delete>` — Manage schedules {#rambla-schedule}]
Manages recurring cron schedules that start a fresh agent on every run. Run workspaces are archived when each run ends by default; pass `--no-archive-on-finish` to `create` or `update` to [keep subsequent run workspaces](/docs/schedules#keep-run-workspaces) active (the **Archive on finish** option in the app).

| Subcommand                        | Description                                                                            |
| --------------------------------- | -------------------------------------------------------------------------------------- |
| `rambla schedule create <prompt>` | Create a new-agent schedule.                                                           |
| `rambla schedule ls`              | List new-agent schedules. Pass `--all` to include schedules targeting existing agents. |
| `rambla schedule inspect <id>`    | Show schedule configuration and run summary.                                           |
| `rambla schedule logs <id>`       | Show recent runs and output for a schedule.                                            |
| `rambla schedule pause <id>`      | Pause an active schedule.                                                              |
| `rambla schedule resume <id>`     | Resume a paused schedule.                                                              |
| `rambla schedule run-once <id>`   | Trigger one immediate run without changing the schedule's cadence.                     |
| `rambla schedule update <id>`     | Update an existing schedule in place.                                                  |
| `rambla schedule delete <id>`     | Permanently delete a schedule.                                                         |

**`schedule create` and `schedule update` flags**:

| Flag                      | Availability       | Description                                                                           |
| ------------------------- | ------------------ | ------------------------------------------------------------------------------------- |
| `--every <duration>`      | `create`, `update` | Cron-compatible cadence preset (for example `5m`, `1h`). Compiled to five-field cron. |
| `--cron <expr>`           | `create`, `update` | Five-field cron expression.                                                           |
| `--timezone <iana>`       | `create`, `update` | IANA time zone for cron cadence (default `UTC`). Requires `--cron` on `update`.       |
| `--name <name>`           | `create`, `update` | Schedule name. On `update`, an empty string clears the name.                          |
| `--prompt <text>`         | `update`           | Replace the schedule prompt.                                                          |
| `--provider <provider>`   | `create`, `update` | Provider, or `provider/model` (for example `codex/gpt-5.4`).                          |
| `--model <model>`         | `update`           | Model ID for new-agent target.                                                        |
| `--mode <mode>`           | `create`, `update` | Provider-specific operational mode.                                                   |
| `--thinking <id>`         | `create`           | Thinking option ID for new-agent runs.                                                |
| `--cwd <path>`            | `create`, `update` | Working directory (default: current directory; required with `--host`).               |
| `--run-now`               | `create`           | Start one immediate run on creation.                                                  |
| `--archive-on-finish`     | `create`, `update` | Archive each run's workspace when the run ends (default).                             |
| `--no-archive-on-finish`  | `create`, `update` | Keep each run's workspace and agent active (**Archive on finish** off).               |
| `--max-runs <n>`          | `create`, `update` | Maximum number of runs.                                                               |
| `--no-max-runs`           | `update`           | Clear the max-runs limit.                                                             |
| `--expires-in <duration>` | `create`, `update` | Relative time to live (for example `10h`).                                            |
| `--no-expires-in`         | `update`           | Clear the expiration time.                                                            |

```bash
rambla schedule create --every 30m --name overnight-refactor --provider codex/gpt-5.4 --cwd ~/dev/my-app --max-runs 16 --expires-in 10h "Continue the refactor."
rambla schedule create --cron "0 9 * * 1-5" --timezone America/New_York --no-archive-on-finish --cwd ~/dev/my-app "Triage overnight CI failures."
rambla schedule update sched_123 --every 10m --no-max-runs
```

:::

:::entry[`rambla heartbeat <create|update|delete>` — Manage agent heartbeats {#rambla-heartbeat}]
Creates, updates, or deletes recurring cron prompts sent back into the calling agent's own conversation. Requires `RAMBLA_AGENT_ID` (must run inside a Rambla agent). Heartbeats require a raw five-field `--cron` expression and do not support `--every`.

| Subcommand                         | Flags and behavior                                                                                             |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `rambla heartbeat create <prompt>` | `--cron <expr>` (required), `--timezone <iana>`, `--name <name>`, `--max-runs <n>`, `--expires-in <duration>`. |
| `rambla heartbeat update <id>`     | `--cron <expr>` (required), `--timezone <iana>`. Changes cadence only; target and prompt stay fixed.           |
| `rambla heartbeat delete <id>`     | Delete a heartbeat owned by the calling agent.                                                                 |

```bash
rambla heartbeat create --cron "*/20 * * * *" --name build-watch "Check CI status and report blockers."
rambla heartbeat update hb_123 --cron "*/10 * * * *"
rambla heartbeat delete hb_123
```

:::

## Daemon and server {#daemon-and-server}

:::entry[`rambla onboard` — Run first-time setup {#rambla-onboard}]
Runs first-time setup, persists configuration, starts the local daemon (or reloads if already running), and prints pairing instructions. Running bare `rambla` (or `rambla --relay` / `rambla --no-relay`) invokes `rambla onboard`. Running `rambla <directory>` opens Rambla Desktop at that directory instead. Local-only (rejects `--host`).

| Flag                             | Description                                                                                                                                                                                                                          |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `--home <path>`                  | Local daemon home (default `~/.rambla`).                                                                                                                                                                                             |
| `--listen <listen>`              | Listen target (`host:port`, port, or Unix socket path). Cannot be combined with `--port`.                                                                                                                                            |
| `--port <port>`                  | TCP port to listen on (default `6767`). Cannot be combined with `--listen`.                                                                                                                                                          |
| `--relay`                        | Enable relay connection without prompting.                                                                                                                                                                                           |
| `--no-relay`                     | Disable relay connection and skip pairing output.                                                                                                                                                                                    |
| `--no-mcp`                       | Set legacy `daemon.mcp.enabled` to `false`. Ignored if `daemon.tools.enabled` is explicitly `true` (set `daemon.tools.enabled: false` directly instead). Does not disable the external HTTP MCP server (`daemon.mcpServer.enabled`). |
| `--hostnames <hosts>`            | Allowed hostnames (comma-separated, for example `"myhost,.example.com"`, or `"true"` for any).                                                                                                                                       |
| `--timeout <seconds>`            | Maximum time to wait for daemon readiness (default `600`).                                                                                                                                                                           |
| `--voice <ask\|enable\|disable>` | Voice feature setup mode (default `ask`; non-TTY defaults to disabled).                                                                                                                                                              |

```bash
rambla onboard --port 6767 --no-relay
rambla ~/dev/my-app
```

:::

:::entry[`rambla daemon <start|run|stop|status|restart|reload|pair|config|set-password>` — Manage the daemon {#rambla-daemon}]
Controls local and remote Rambla daemons. Root aliases exist for `rambla start`, `rambla status`, `rambla restart`, `rambla reload`, and `rambla pair` (root `rambla run` and `rambla stop` remain agent commands).

| Subcommand                               | Scope             | Flags and behavior                                                                                                                                                                                                                                                                                                                                           |
| ---------------------------------------- | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `rambla daemon start`                    | Local (`--home`)  | Start a managed background daemon from `config.json`. Ignores inherited daemon-setting env overrides (`PORT`, `RAMBLA_LISTEN`, relay, voice, web UI). `--timeout <seconds>` sets the readiness deadline (default `600`).                                                                                                                                     |
| `rambla daemon run`                      | Local (`--home`)  | Run the daemon in the foreground for deployments, honoring environment overrides such as `RAMBLA_LISTEN` and `RAMBLA_RELAY_ENABLED`. Returns `already_running` if a live supervisor owns the home.                                                                                                                                                           |
| `rambla daemon stop`                     | Local or `--host` | Stop the daemon. `--timeout <seconds>` (default `15`), `--force` (local `--home` only; permits forced process-tree cleanup; cannot combine with `--keep-terminals`), `--keep-terminals` (leave terminals running for the next daemon), `--kill-timeout <seconds>` (default `3`).                                                                             |
| `rambla daemon status`                   | Local or `--host` | Report local supervisor state, published endpoint, configured listen address, RPC reachability, and the live relay connection.                                                                                                                                                                                                                               |
| `rambla daemon restart`                  | Local or `--host` | Request a replacement worker from the existing supervisor while retaining launch arguments. `--timeout <seconds>` (default `600`), `--kill-terminals` (close terminals instead of preserving them).                                                                                                                                                          |
| `rambla daemon reload`                   | Local or `--host` | Validate and apply runtime-safe `config.json` changes without restarting. Reports `appliedPaths`, `restartRequiredPaths`, and `overrideControlledPaths`.                                                                                                                                                                                                     |
| `rambla daemon pair`                     | Local or `--host` | Print the pairing QR code, link, and relay connection URI. Fails with `RELAY_DISABLED` when relay is off unless `--relay` is passed.                                                                                                                                                                                                                         |
| `rambla daemon config <get\|set\|unset>` | Local (`--home`)  | Read or edit `config.json` and reload if running: `get [path]`, `set <path> <value>` (`--string` prevents JSON parsing), `unset <path>`. Sensitive keys are redacted in `get`. Relay addresses are saved as `host:port`, and a [relay setting](/docs/server/remote-access#use-your-own-relay) that the running daemon takes from the environment is refused. |
| `rambla daemon set-password`             | Local (`--home`)  | Set or change the host password interactively. Pass `--remove` to clear it. Access control stays as it is.                                                                                                                                                                                                                                                   |

```bash
rambla daemon config set daemon.listen 127.0.0.1:6799 --home ~/rambla-test
rambla daemon start --home ~/rambla-test
RAMBLA_LISTEN=127.0.0.1:6799 RAMBLA_RELAY_ENABLED=false rambla daemon run --home ~/rambla-test
rambla daemon reload
rambla daemon restart --kill-terminals
rambla daemon stop --keep-terminals
rambla daemon pair --relay
```

:::

## Connected hosts and access {#connected-hosts-and-access}

:::entry[`rambla host <ls|add|inspect|update|enable|disable|rm>` — Manage connected hosts {#rambla-host}]
Manages remote daemon connections saved on the selected daemon. Targets are addressed by `registrationId`, not by label. Credentials are omitted from JSON output.

| Subcommand                              | Flags and behavior                                                                                                                                                                                                                      |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `rambla host ls`                        | List saved host registrations, including disabled and failed entries.                                                                                                                                                                   |
| `rambla host add <connection>`          | Save a host connection (TCP/`host:port`, `ws://`/`wss://`, socket/pipe, `ssh://`, or relay/pairing URL). `--label <name>`, `--meta <key=value>` (repeatable).                                                                           |
| `rambla host inspect <registration-id>` | Show safe connection details, status, and recovery guidance.                                                                                                                                                                            |
| `rambla host update <registration-id>`  | Update registration fields: `--label <name>`, `--connection <connection>`, `--replace-identity` (accept a changed destination identity), `--meta <key=value>` (repeatable; replaces supplied keys), `--remove-meta <key>` (repeatable). |
| `rambla host enable <registration-id>`  | Enable a disabled host registration.                                                                                                                                                                                                    |
| `rambla host disable <registration-id>` | Disable a host registration without removing it.                                                                                                                                                                                        |
| `rambla host rm <registration-id>`      | Remove a saved registration. Running agents and workspaces on that host continue running.                                                                                                                                               |

```bash
rambla host add 'ssh://deploy@build-box' --label build-box --meta team=infra
rambla host ls --json
rambla host update hst_123 --connection 'ssh://deploy@new-box' --replace-identity
rambla host rm hst_123
```

:::

:::entry[`rambla access <status|enable|disable|require-relay-invites|invite|ls|revoke>` — Manage access control {#rambla-access}]
Turns access control on or off and manages accounts, signed-in devices, and single-use invites. Works against a running daemon or directly against `rambla.db` when the local daemon is stopped.

| Subcommand                            | Flags and behavior                                                                                                                                                                                                                     |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `rambla access status`                | Show whether access control is on, whether invite-only relay is on, and which account you are using.                                                                                                                                   |
| `rambla access enable`                | Require a saved sign-in, an invite, or the host password on every remote route. Also turns on invite-only relay.                                                                                                                       |
| `rambla access disable`               | Let direct connections connect with no sign-in required. Invite-only relay stays on, and a host password, if set, is still required.                                                                                                   |
| `rambla access require-relay-invites` | Turn on invite-only relay and leave direct connections as they are. Cannot be undone.                                                                                                                                                  |
| `rambla access invite`                | Create a single-use invite. `--account <name>` invites a new person; `--add-device <accountId>` adds a device to an existing account; `--role <collaborator\|owner>` (default `collaborator`); `--expires <duration>` (default `24h`). |
| `rambla access ls`                    | List accounts (with role `owner`, `collaborator`, or `service`), signed-in devices, and pending invites.                                                                                                                               |
| `rambla access revoke <id>`           | Remove an account (`acc_`), sign out a device (`cred_`), or revoke an invite (`inv_`). Disconnects active sessions immediately.                                                                                                        |

```bash
rambla access enable
rambla access invite --account Alex --role collaborator --expires 1h
rambla access invite --add-device owner
rambla access ls
rambla access revoke cred_123
```

:::

:::entry[`rambla permit <ls|allow|deny>` — Manage permission requests {#rambla-permit}]
Lists, approves, or denies pending tool-permission requests from agents.

| Subcommand                             | Flags and behavior                                                                                                                                         |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `rambla permit ls`                     | List all pending permission requests across agents.                                                                                                        |
| `rambla permit allow <agent> [req_id]` | Approve a request. `--all` approves all pending requests for `<agent>`; `--input <json>` passes modified tool input parameters.                            |
| `rambla permit deny <agent> [req_id]`  | Deny a request. `--all` denies all pending requests for `<agent>`; `--message <msg>` provides a denial reason; `--interrupt` stops the agent after denial. |

```bash
rambla permit ls
rambla permit allow abc123 --all
rambla permit deny abc123 req_456 --message "Do not push directly" --interrupt
```

:::

## Providers, usage, and plugins {#providers-usage-and-plugins}

:::entry[`rambla provider <ls|models|diagnostic>` — Inspect agent providers {#rambla-provider}]
Inspects configured agent providers, available models, and daemon runtime diagnostics.

| Subcommand                              | Flags and behavior                                                                                                               |
| --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `rambla provider ls`                    | List configured providers and availability status.                                                                               |
| `rambla provider models <provider>`     | List models for a provider. Pass `--thinking` to include thinking option IDs per model.                                          |
| `rambla provider diagnostic <provider>` | Report configured command, daemon `PATH` and shell, matching binaries, resolved path, version, model count, and provider status. |

```bash
rambla provider ls
rambla provider models codex --thinking
rambla provider diagnostic claude --json
```

:::

:::entry[`rambla usage [ls|inspect]` — Show account usage reports {#rambla-usage}]
Shows account quotas and balances reported by the host's usage sources. Bare `rambla usage` is equivalent to `rambla usage ls`. Uses the host's five-minute cache unless `--refresh` is passed.

| Subcommand                         | Flags and behavior                                                                                                                                                                          |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `rambla usage ls`                  | List account usage reports. `--agent <id>` selects the account quota associated with that agent (not token consumption); `--refresh` bypasses the cache.                                    |
| `rambla usage inspect <report-id>` | Show the complete report for an exact opaque Report ID, including reset times, balances, plan details, and login errors. `--refresh` bypasses the cache. Cannot be combined with `--agent`. |

```bash
rambla usage
rambla usage ls --agent abc123 --refresh
rambla usage inspect claude:default --json
```

:::

:::entry[`rambla plugin <init|ls|logs|install|update|reload|enable|disable|require|unrequire|remove>` — Manage plugins {#rambla-plugin}]
Scaffolds and manages trusted, unsandboxed plugins on a daemon. `install` has the alias `add`.

| Subcommand                       | Flags and behavior                                                                                                                                                                                                                                                                                                                                                  |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `rambla plugin init <directory>` | Scaffold a typecheckable local plugin. `--id <id>` sets the manifest ID (defaults to directory name); `--server-only` omits client UI files and React dependencies.                                                                                                                                                                                                 |
| `rambla plugin ls [id]`          | List configured plugins (or one plugin by ID) without contacting remote sources.                                                                                                                                                                                                                                                                                    |
| `rambla plugin logs <id>`        | Show recent daemon-side stdout and stderr for a plugin.                                                                                                                                                                                                                                                                                                             |
| `rambla plugin install <source>` | Alias `add`. Trust and install from registry (`owner/slug`), local directory (`./plugin`), Git (`git:owner/repo` or URL, optional `:subdir`), or `npm:`. `--id <id>` overrides the runtime ID; `--ref <ref>` pins a Git ref; `--path <path>` sets a subdirectory. `--require` also marks the installed plugin [required](/docs/reference/plugins#required-plugins). |
| `rambla plugin update [id]`      | Review and apply updates. `--all` checks all plugins; `--check` lists updates without installing; `--yes` applies without prompting; `--ref <ref>` applies a Git ref; `--version <version>` applies an npm version, tag, or range.                                                                                                                                  |
| `rambla plugin reload <id>`      | Stop and restart a plugin, waiting behind queued plugin work.                                                                                                                                                                                                                                                                                                       |
| `rambla plugin enable <id>`      | Enable a disabled plugin.                                                                                                                                                                                                                                                                                                                                           |
| `rambla plugin disable <id>`     | Disable a plugin without removing its configuration.                                                                                                                                                                                                                                                                                                                |
| `rambla plugin require <id>`     | Mark a plugin as required for the daemon to start and stay running. Pass `--offline` to edit local `config.json` directly when the daemon is stopped.                                                                                                                                                                                                               |
| `rambla plugin unrequire <id>`   | Clear the required flag from a plugin. Pass `--offline` when the local daemon is stopped.                                                                                                                                                                                                                                                                           |
| `rambla plugin remove <id>`      | Remove a plugin's configuration from the daemon.                                                                                                                                                                                                                                                                                                                    |

```bash
rambla plugin init ./my-plugin --server-only
rambla plugin install owner/slug
rambla plugin install owner/slug --require
rambla plugin update --all --check
rambla plugin require my-plugin --offline
```

:::

:::entry[`rambla auth <ls|login|start|observe|input|cancel|disconnect|revoke>` — Manage plugin authentication sources {#rambla-auth}]
Signs in to, observes, and disconnects plugin [authentication sources](/docs/reference/plugins#authentication-sources) on the selected host. Independent of agent providers and daemon pairing. Keep the same target and `RAMBLA_HOME` across a sign-in journey because `RAMBLA_HOME/cli-client-id` owns attempt observation and input.

| Subcommand                           | Flags and behavior                                                                                                                                                                                                             |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `rambla auth ls`                     | List authentication sources, method IDs, status, and any environment variable override (`via: "env_override"`, `envKey`).                                                                                                      |
| `rambla auth login <source-id>`      | Interactive sign-in. `--method <method-id>` selects a method when more than one exists; `--no-open` keeps browser links closed and sets `isLocalClient: false` for headless or remote clients. Ctrl-C cancels and exits `130`. |
| `rambla auth start <source-id>`      | Start an attempt asynchronously and return a receipt immediately. `--method <method-id>`.                                                                                                                                      |
| `rambla auth observe <attempt-id>`   | Return the current attempt snapshot and next commands. Pass `--wait` to wait for completion (returns exit code `2` when a non-interactive caller must supply input; resumes interactive prompts on a human terminal).          |
| `rambla auth input <attempt-id>`     | Submit prompt input (max 16384 chars; one trailing line ending stripped). `--prompt <prompt-id>` (required), plus either `--file <path>` (UTF-8 file) or `--stdin` (pipe). Never pass secrets as positional arguments.         |
| `rambla auth cancel <attempt-id>`    | Request cancellation. Reports `cancelled`, `terminal`, or `too_late` (exit code `2` once the host admits a credential save).                                                                                                   |
| `rambla auth disconnect <source-id>` | Clear the local saved login for `<source-id>`. Existing sessions can keep credentials already issued to them.                                                                                                                  |
| `rambla auth revoke <source-id>`     | Available when the source supports remote revocation. Revokes remotely before clearing the local login; retains local state if remote revocation fails.                                                                        |

**Exit codes**: `0` for success or an active one-shot receipt, `1` for a failed, expired, or cancelled attempt or command error, `2` for required non-interactive input or `too_late` cancellation, and `130` for Ctrl-C during observation or method selection.

```bash
rambla auth ls
rambla auth login synthetic-auth --no-open
rambla auth start <source-id> --method <method-id> --json
secret-manager read <entry> | rambla auth input <attempt-id> --prompt <prompt-id> --stdin --json
rambla auth observe <attempt-id> --wait --json
rambla auth disconnect <source-id>
```

:::

:::entry[`rambla hooks [agent] [event]` — Deprecated no-op {#rambla-hooks}]
Retained as a silent exit-0 no-op so leftover terminal agent hook entries in uncleaned configs never fail an agent session. Terminal agent status is now reported natively via OSC 7501.

```bash
rambla hooks claude stop
```

:::

## Rambla Hub {#hub}

:::entry[`rambla hub <login|init|connect|status|disconnect|permissions|projects|export|deploy|run|logout>` — Manage Rambla Hub {#rambla-hub}]
Authenticates with Rambla Hub, enrolls daemons, manages daemon permissions, and exports, deploys, or runs Hub triggers.

| Subcommand                                     | Flags and behavior                                                                                                                                                                                                                                        |
| ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `rambla hub login [origin]`                    | Open the Hub approval page and store an organization-scoped CLI credential under `RAMBLA_HOME`.                                                                                                                                                           |
| `rambla hub init`                              | Interactive TTY wizard that signs in, connects the daemon, and writes a starter trigger under `.rambla/triggers/`.                                                                                                                                        |
| `rambla hub connect [origin]`                  | Enroll the selected daemon with a Hub. `--api-key <secret>`, `--permission <permission...>` (grant daemon permissions during enrollment).                                                                                                                 |
| `rambla hub status`                            | Show the selected daemon's current Hub relationship.                                                                                                                                                                                                      |
| `rambla hub disconnect`                        | Disconnect the daemon from its Hub. `--force` removes local authority without notifying the Hub.                                                                                                                                                          |
| `rambla hub permissions <list\|grant\|revoke>` | `list` shows granted daemon permissions; `grant <permission>` and `revoke <permission>` update them (for example `hub.execute`).                                                                                                                          |
| `rambla hub projects`                          | List legacy projects in the authenticated organization. `--hub <origin>`, `--api-key <secret>`.                                                                                                                                                           |
| `rambla hub export [directory]`                | Export active Hub triggers as one YAML file per trigger (default directory: `.rambla/triggers`). `--hub <origin>`, `--api-key <secret>`, `--force` (overwrite differing files).                                                                           |
| `rambla hub deploy`                            | Validate and install `.rambla/triggers/*.yml` from the repository root. `--dry-run` validates without installing; `-p, --project <slug>` deploys a legacy project bundle; `--hub <origin>`, `--api-key <secret>`.                                         |
| `rambla hub run [trigger] [prompt]`            | Dispatch a `manual.run` trigger. `-i, --input <name=value>` (repeatable), `--prompt-file <path>`, `--actor <name>` (default `rambla-cli`), `--delivery-key <key>` (idempotent retry key), `-p, --project <slug>`, `--hub <origin>`, `--api-key <secret>`. |
| `rambla hub logout`                            | Remove the stored Hub CLI login. `--disconnect-daemon` also disconnects a daemon on the same Hub; `--force` removes daemon authority without notifying the Hub.                                                                                           |

**Destination and credential precedence**: origin resolves from `[origin]` / `--hub`, then `RAMBLA_HUB_URL`, then the active stored login, then `https://hub.rambla.sh`. Credentials resolve from `--api-key`, then `RAMBLA_HUB_API_KEY`, then a stored login matching the exact origin.

```bash
rambla hub login
rambla hub connect --permission hub.execute
rambla hub deploy --dry-run
rambla hub run deploy -i environment=staging "ship the hotfix"
```

:::

## Global options {#global-options}

Global options can be placed before or after the command name.

| Flag                               | Default     | Description                                                                                                                                                     |
| ---------------------------------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `-v, --version`                    | —           | Print the CLI version and exit.                                                                                                                                 |
| `-o, --format <table\|json\|yaml>` | `table`     | Output format: `table`, `json`, or `yaml`.                                                                                                                      |
| `--json`                           | `false`     | Alias for `--format json`.                                                                                                                                      |
| `-q, --quiet`                      | `false`     | Minimal output (IDs only).                                                                                                                                      |
| `--no-headers`                     | `false`     | Omit table header rows.                                                                                                                                         |
| `--no-color`                       | `false`     | Disable ANSI colors in terminal output.                                                                                                                         |
| `--host <host>`                    | —           | Explicit daemon endpoint (`host:port`, `ws://`/`wss://`, Unix socket, Windows pipe, `ssh://`, or pairing offer URL). Overrides `RAMBLA_HOST` and `RAMBLA_HOME`. |
| `--home <path>`                    | `~/.rambla` | Local daemon home directory. Overrides `RAMBLA_HOME` and `RAMBLA_HOST`.                                                                                         |

Passing both `--home` and `--host`, conflicting duplicates of either flag, or setting both `RAMBLA_HOME` and `RAMBLA_HOST` without a CLI flag fails with `TARGET_AMBIGUOUS`. Local-only commands (`onboard`, `start`, `daemon run`, `daemon config`, `daemon set-password`) reject `--host` and ignore `RAMBLA_HOST`.
