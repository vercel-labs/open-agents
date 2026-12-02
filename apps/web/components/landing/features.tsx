"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { FeatureAgent } from "./feature-agent";
import { FeatureSandbox } from "./feature-sandbox";
import { FeatureWorkflow } from "./feature-workflow";
import { Stage, type StageTone } from "./stage";
import { Window } from "./window";

function Spotlight({
  tone,
  title,
  description,
  bullets,
  flip,
  window: windowContent,
}: {
  readonly tone: StageTone;
  readonly title: string;
  readonly description: string;
  readonly bullets: readonly string[];
  readonly flip?: boolean;
  readonly window: ReactNode;
}) {
  return (
    <div className="grid items-center md:grid-cols-2">
      <div
        className={cn(
          "px-6 py-16 sm:px-10 md:py-20 lg:py-24",
          flip ? "order-1 md:order-2" : "order-1 md:order-1",
        )}
      >
        <h2 className="text-balance text-2xl font-semibold tracking-tighter sm:text-3xl md:text-4xl">
          {title}
        </h2>
        <p className="mt-4 text-balance text-base leading-relaxed text-(--l-fg-2) sm:mt-5 sm:text-lg">
          {description}
        </p>
        <ul className="mt-4 space-y-3 sm:mt-5">
          {bullets.map((b) => (
            <li
              key={b}
              className="flex items-center gap-3 text-(--l-fg-2) sm:text-lg"
            >
              <span className="h-1.5 w-1.5 bg-(--l-fg-2)" />
              {b}
            </li>
          ))}
        </ul>
      </div>

      <div
        className={flip ? "order-2 md:order-1 -mr-px" : "order-2 md:order-2"}
      >
        <Stage tone={tone}>
          <div className="mx-auto w-full max-w-[1160px]">
            <Window>{windowContent}</Window>
          </div>
        </Stage>
      </div>
    </div>
  );
}

export function LandingFeatures() {
  return (
    <section>
      <div className="relative mx-auto max-w-[1320px] overflow-hidden">
        <div
          className="absolute left-1/2 top-0 hidden h-full w-px md:block"
          style={{ backgroundColor: "var(--l-border)" }}
        />
        <div>
          <Spotlight
            tone="slate"
            title="Agents that ship real code."
            description="Mention eve Coding Agent in Slack or on a GitHub issue or pull request. It investigates bugs, reviews changes, edits code, and opens pull requests for your team to review."
            bullets={[
              "Starts from Slack threads and GitHub mentions",
              "Investigation and review skills built in",
              "Multi-model support with AI Gateway",
            ]}
            window={<FeatureAgent />}
          />

          <Spotlight
            tone="ash"
            title="Cloud sandboxes, not local machines."
            description="Code and commands run in an isolated Vercel Sandbox. Vercel Connect supplies repository-scoped credentials, so the agent stores no GitHub token."
            bullets={[
              "Isolated execution in Vercel Sandbox",
              "Repository-scoped GitHub credentials via Vercel Connect",
              "Persist files across sandboxes with Vercel Drives",
            ]}
            flip
            window={<FeatureSandbox />}
          />

          <Spotlight
            tone="iron"
            title="Durable sessions that survive anything."
            description="eve sessions run on Vercel Workflows, so conversations persist across interruptions and wait for tools or human input. No work is lost mid-run."
            bullets={[
              "Sessions that persist across interruptions",
              "Approval gates pause work until someone answers",
              "Follow tool calls and handoffs in Agent Runs",
            ]}
            window={<FeatureWorkflow />}
          />
        </div>
      </div>
    </section>
  );
}
