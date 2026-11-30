export const SITE_URL = "https://open-agents.dev";

export const LINKS = {
  codingAgent: "https://vercel.com/templates/eve/eve-coding-agent-template",
  companyBrain: "https://vercel.com/templates/eve/eve-company-brain-template",
  softwareFactory: "https://vercel.com/templates/eve/eve-software-factory",
  eveTemplates: "https://vercel.com/templates/eve",
  eveGettingStarted: "https://eve.dev/docs/getting-started",
  eveOnVercel: "https://vercel.com/docs/frameworks/agents/eve",
  eveGitHub: "https://github.com/vercel/eve",
  openAgentsGitHub: "https://github.com/vercel-labs/open-agents",
} as const;

export const AGENT_PROMPT = `I want to build a coding agent with the eve framework, starting from the eve Coding Agent template: ${LINKS.codingAgent}

Read the template's setup guide and follow it to deploy the agent to Vercel, configure its Slack and GitHub connectors, and set GITHUB_ORG.

To find related guides, search the Vercel Knowledge Base with the Vercel CLI:
npx vercel@latest kb search "eve"`;
