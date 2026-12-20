---
title: 相关项目
description: 由社区构建的 Rambla 插件、集成工具与托管部署方案。
nav: 相关项目
---

# 相关项目 {#related-projects}

由社区构建的插件、编辑器集成与托管部署方案，用于扩展 Rambla。

## 插件 {#plugins}

在[插件市场](/plugins)浏览经过审核的社区插件。如果你想开发并发布自己的插件，请参见[插件](/docs/plugins)。

插件不在沙箱中运行，具有完整的本地访问权限。安装前请先阅读插件介绍页和源代码。

## 工具与集成 {#tools-and-integrations}

| 项目                                                                                           | 作用                                                                                          |
| ---------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| [Rambla for VS Code](https://marketplace.visualstudio.com/items?itemName=hinnes.rambla-vscode) | 在 VS Code 中打开对应的 Rambla 项目或 worktree，并添加 Agent 聊天、文件提及和编辑器链接。     |
| [VS Code Web plugin](https://github.com/itsjustanks/rambla-plugin-vscode-web)                  | 通过 VS Code 隧道在 `vscode.dev` 中打开正在运行的 Rambla worktree，包括无界面主机上的工作区。 |
| [Rambla Icon](https://github.com/gpambrozio/rambla-menubar)                                    | 在 macOS 菜单栏中显示各个 Rambla 主机上的工作区状态，一键打开工作区。                         |
| [Rambla Cross-Daemon Comms](https://github.com/xpufx/rambla-cross-daemon-comms)                | 让 Agent 通过 MCP 服务器与另一个 Rambla daemon 上的 Agent 通信。                              |
| [Rambla Antigravity ACP](https://github.com/tiezbro/rambla-agy-acp)                            | 通过 ACP 把 Google Antigravity CLI 接入 Rambla，并处理 Rambla 特有的上下文、权限和并发。      |
| [Desvio](https://github.com/cleiter/desvio)                                                    | 基于一组分支重建个人 fork，用 Agent 解决新冲突，用 Git rerere 重放已知的解决方案。            |

## 托管与基础设施 {#hosting-and-infrastructure}

| 项目                                                                          | 作用                                                                                                                                                          |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Rambla Self-hosted](https://github.com/blockfeed/rambla-selfhosted)          | 把 Rambla 网页界面和本地 daemon 打包为 Docker 部署。                                                                                                          |
| [Devbox Fleet](https://github.com/omrihaviv/devbox-fleet)                     | 为每位开发者创建并维护带有 Rambla、编程 Agent 和 Tailscale 访问的 GCP 开发机。                                                                                |
| [Rambla Vercel Sandbox](https://github.com/vercel-labs/rambla-vercel-sandbox) | 创建持久化的 Vercel Sandbox，在其中运行 Rambla daemon，并通过 Vercel AI Gateway 使用 Codex、Claude Code、OpenCode 或 Pi。可将每个沙箱配对为远程 Rambla 主机。 |
