import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-sm border px-2 py-0.5 font-mono text-[11px] font-medium whitespace-nowrap transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-[var(--wb-elevated)] text-[var(--wb-ink)]",
        pass: "border-[var(--wb-pass)]/40 bg-[var(--wb-pass)]/12 text-[var(--wb-pass)]",
        warn: "border-[var(--wb-warn)]/40 bg-[var(--wb-warn)]/12 text-[var(--wb-warn)]",
        fail: "border-[var(--wb-fail)]/40 bg-[var(--wb-fail)]/12 text-[var(--wb-fail)]",
        outline:
          "border-[var(--wb-hairline)] bg-transparent text-[var(--wb-muted)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export type BadgeProps = React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants>;

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}
