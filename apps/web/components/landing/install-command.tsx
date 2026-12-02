"use client";

import { useState } from "react";
import { AGENT_COMMAND, HUMAN_COMMAND } from "@/app/links";
import { cn } from "@/lib/utils";

type Audience = "humans" | "agents";

const COMMANDS: Record<Audience, string> = {
  humans: HUMAN_COMMAND,
  agents: AGENT_COMMAND,
};

/**
 * eve's install prompt (as on eve.dev): toggles between the `eve init` command
 * for people and the skills command for coding agents, with copy-to-clipboard.
 */
export function InstallCommand({ className }: { readonly className?: string }) {
  const [audience, setAudience] = useState<Audience>("humans");
  const [copied, setCopied] = useState(false);
  const command = COMMANDS[audience];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div className="flex items-center gap-1 text-xs">
        {(["humans", "agents"] as const).map((value, index) => (
          <span key={value} className="flex items-center gap-1">
            {index > 0 && (
              <span className="h-3 w-px bg-(--l-border)" aria-hidden="true" />
            )}
            <button
              type="button"
              onClick={() => setAudience(value)}
              aria-pressed={audience === value}
              className={cn(
                "rounded-md px-2 py-1 transition-colors",
                audience === value
                  ? "text-(--l-fg)"
                  : "text-(--l-fg-3) hover:text-(--l-fg-2)",
              )}
            >
              {value === "humans" ? "For you" : "For your agent"}
            </button>
          </span>
        ))}
      </div>
      <div className="flex items-center gap-3 rounded-md border border-(--l-border) bg-(--l-surface) px-3 py-2 font-mono text-sm">
        <span className="text-(--l-fg-4)" aria-hidden="true">
          $
        </span>
        <code className="flex-1 truncate text-(--l-fg)">{command}</code>
        <button
          type="button"
          onClick={copy}
          className="text-xs text-(--l-fg-3) transition-colors hover:text-(--l-fg)"
          aria-label={`Copy ${command}`}
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
    </div>
  );
}
