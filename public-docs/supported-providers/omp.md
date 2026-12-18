---
title: Oh My Pi
description: Install and turn on Oh My Pi for Rambla.
nav: Oh My Pi
order: 30
category: Providers
---

# Oh My Pi

Rambla runs Oh My Pi (OMP) through your installed `omp` CLI. It uses your existing credentials and settings.

## Getting started

Oh My Pi is built into Rambla and off by default.

1. Install [Oh My Pi](https://github.com/can1357/oh-my-pi) on your daemon host, and make sure that `omp` runs in a terminal.
2. In Rambla, open **Settings → Host → Providers** and turn on **Oh My Pi**.
3. Choose **Oh My Pi** when you start an agent.

If `omp` is outside your daemon PATH, use a [command override](/docs/custom-providers#custom-binary). You can also enable `omp` in `~/.rambla/config.json` under `agents.providers.omp`. To run a second OMP profile with its own settings, see [OMP profiles](https://github.com/getrambla/rambla/blob/main/docs/custom-providers.md#omp-profiles-and-pi-compatible-forks) on GitHub.

## Permission modes

**Full Access** is the default mode.

| Mode           | Effect                                                   |
| -------------- | -------------------------------------------------------- |
| Full Access    | Tools run without prompts.                               |
| Write Approval | Reads run without prompts. Writes require approval.      |
| Always Ask     | Tools that write files or run commands require approval. |

## Tools, subagents, and sessions

- Oh My Pi agents can use Rambla's tools, such as the tools that create and message other agents.
- Subagents that Oh My Pi starts appear as subagents in Rambla.
- Rambla can import sessions that you started in a terminal. It reads them from `~/.omp/agent/sessions`.
