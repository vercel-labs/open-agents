import { AGENT_PROMPT, LINKS } from "./links";

const TEMPLATES = [
  {
    name: "eve Coding Agent",
    href: LINKS.codingAgent,
    description:
      "Mention it in Slack or on a GitHub issue or pull request. It investigates bugs, reviews changes, edits code in Vercel Sandbox, and opens pull requests.",
    primary: true,
  },
  {
    name: "eve Company Brain",
    href: LINKS.companyBrain,
    description:
      "A Slack knowledge assistant that answers with cited sources, keeps notes, and runs scheduled work once you connect your company's systems.",
    primary: false,
  },
  {
    name: "eve Software Factory",
    href: LINKS.softwareFactory,
    description:
      "Turns labeled GitHub issues into reviewed draft pull requests through classifier, analyst, implementer, and reviewer stages.",
    primary: false,
  },
] as const;

const MAPPING = [
  {
    from: "Chat-driven coding sessions",
    to: "Mention the agent in Slack or on GitHub issues and pull requests",
  },
  {
    from: "Isolated sandboxes",
    to: "Code and commands run in Vercel Sandbox",
  },
  {
    from: "Durable workflows",
    to: "eve sessions persist on Vercel Workflows across interruptions",
  },
  {
    from: "Multi-model access",
    to: "Models route through AI Gateway from your linked Vercel project",
  },
  {
    from: "Auto-commit and pull requests",
    to: "The agent opens pull requests for your team to review",
  },
] as const;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Open Agents is now eve",
  description:
    "Open Agents has been retired. Build cloud coding agents with eve, Vercel's open-source agent framework.",
  about: {
    "@type": "SoftwareSourceCode",
    name: "eve",
    codeRepository: LINKS.eveGitHub,
    programmingLanguage: "TypeScript",
  },
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="hero">
        <p className="eyebrow">Open Agents has been retired</p>
        <h1>Build your cloud coding agent with eve</h1>
        <p className="lede">
          eve is Vercel&apos;s open-source framework for durable, long-running
          agents. Open Agents showed how to run coding agents in the cloud; the
          eve Coding Agent template is where that work continues.
        </p>
        <div className="actions">
          <a className="button primary" href={LINKS.codingAgent}>
            Deploy eve Coding Agent
          </a>
          <a className="button" href={LINKS.eveGettingStarted}>
            Read the eve docs
          </a>
        </div>
      </section>

      <section>
        <h2>Coming from Open Agents</h2>
        <ul className="mapping">
          {MAPPING.map((row) => (
            <li key={row.from}>
              <span className="from">{row.from}</span>
              <span className="to">{row.to}</span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Start from a template</h2>
        <div className="cards">
          {TEMPLATES.map((template) => (
            <a
              className={template.primary ? "card primary" : "card"}
              href={template.href}
              key={template.name}
            >
              <h3>{template.name}</h3>
              <p>{template.description}</p>
            </a>
          ))}
        </div>
        <p className="more">
          Browse all <a href={LINKS.eveTemplates}>eve templates</a>.
        </p>
      </section>

      <section>
        <h2>Or start from scratch</h2>
        <p>
          Create a project with an agent in <code>agent/</code>, chat with it in
          the terminal UI, then run <code>/deploy</code> to ship it to Vercel.
        </p>
        <pre>
          <code>npx eve@latest init my-agent</code>
        </pre>
        <p>
          See <a href={LINKS.eveGettingStarted}>Get started with eve</a> and{" "}
          <a href={LINKS.eveOnVercel}>eve on Vercel</a>.
        </p>
      </section>

      <section>
        <h2>Using a coding agent?</h2>
        <p>Paste this prompt into Claude Code, Codex, Cursor, or similar:</p>
        <pre>
          <code>{AGENT_PROMPT}</code>
        </pre>
      </section>

      <footer>
        <p>
          eve is open source at{" "}
          <a href={LINKS.eveGitHub}>github.com/vercel/eve</a>. The original Open
          Agents source remains on <a href={LINKS.openAgentsGitHub}>GitHub</a>{" "}
          and is no longer maintained.
        </p>
      </footer>
    </main>
  );
}
