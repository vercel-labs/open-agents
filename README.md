# Open Agents

Open Agents showed how to run background coding agents in the cloud on Vercel. That work continues in **[eve](https://github.com/vercel/eve)**, Vercel's open-source framework for durable, long-running agents.

To build your own cloud coding agent, start with eve.

## Start here

- **[eve Coding Agent](https://vercel.com/templates/eve/eve-coding-agent-template)**: a coding agent for Slack and GitHub that investigates bugs, reviews changes, edits code in Vercel Sandbox, and opens pull requests. The best place to start if you used Open Agents.
- [eve Company Brain](https://vercel.com/templates/eve/eve-company-brain-template): a Slack knowledge assistant with cited answers, notes, and scheduled work.
- [eve Software Factory](https://vercel.com/templates/eve/eve-software-factory): turns labeled GitHub issues into reviewed draft pull requests.
- [All eve templates](https://vercel.com/templates/eve)

To start from scratch:

```bash
npx eve@latest init my-agent
```

See [Get started with eve](https://eve.dev/docs/getting-started) and [eve on Vercel](https://vercel.com/docs/frameworks/agents/eve).

## Coming from Open Agents

| Open Agents | eve Coding Agent |
| --- | --- |
| Chat-driven coding sessions | Mention the agent in Slack or on GitHub issues and pull requests |
| Isolated sandboxes | Code and commands run in Vercel Sandbox |
| Durable workflows | eve sessions persist on Vercel Workflows |
| Multi-model access | Models route through AI Gateway |
| Auto-commit and pull requests | The agent opens pull requests for review |

## This repository

This repository contains the site served at [open-agents.dev](https://open-agents.dev) (`apps/web`).

```bash
pnpm install
pnpm dev
```

---

*Open Agents has migrated to the [eve](https://github.com/vercel/eve) framework. If you're looking for the legacy version of Open Agents, you can reference commit [`cf865e94`](https://github.com/vercel-labs/open-agents/tree/cf865e94de7729751c747171785b6ce57e7b178c).*
