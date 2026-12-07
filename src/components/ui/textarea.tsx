import * as React from "react";
import { cn } from "@/lib/utils";

export function Textarea({
  className,
  ...props
}: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex min-h-20 w-full rounded border border-[var(--wb-hairline)] bg-[var(--wb-elevated)] px-3 py-2 text-sm text-[var(--wb-ink)] placeholder:text-[var(--wb-muted)] disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
}
