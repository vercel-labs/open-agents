# Open Agents has been retired

Open Agents was a Vercel Labs reference app for running background coding agents in the cloud. It is no longer maintained, and the hosted app at [open-agents.dev](https://open-agents.dev) has been shut down.

**Build your cloud coding agent with [eve](https://github.com/vercel/eve) instead.** eve is Vercel's open-source framework for durable, long-running agents.

## Start here

- **[eve Coding Agent](https://vercel.com/templates/eve/eve-coding-agent-template)**: a coding agent for Slack and GitHub that investigates bugs, reviews changes, edits code in Vercel Sandbox, and opens pull requests. This is the closest replacement for Open Agents.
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

This repository now contains only the static page served at open-agents.dev (`apps/web`). The original Open Agents application is in the git history, but it is unmaintained and should not be deployed.

```bash
pnpm install
pnpm dev
```
