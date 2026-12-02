import type { ComponentProps } from "react";
import { LINKS } from "@/app/links";
import { Button } from "@/components/ui/button";

function VercelIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M12 1L24 22H0L12 1Z" />
    </svg>
  );
}

/** Primary call to action: deploy the eve Coding Agent template on Vercel. */
export function DeployButton({
  children = "Deploy eve Coding Agent",
  ...props
}: Omit<ComponentProps<typeof Button>, "asChild">) {
  return (
    <Button {...props} asChild>
      <a href={LINKS.codingAgent}>
        <VercelIcon />
        {children}
      </a>
    </Button>
  );
}
