"use client";

import * as React from "react";
import * as SwitchPrimitive from "@radix-ui/react-switch";
import { cn } from "@/lib/utils";

export function Switch({
  className,
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border border-[var(--wb-hairline)] bg-[var(--wb-elevated)] transition-colors data-[state=checked]:border-[var(--wb-accent)] data-[state=checked]:bg-[var(--wb-accent)]",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        className={cn(
          "pointer-events-none block size-4 rounded-full bg-[var(--wb-ink)] shadow-xs transition-transform data-[state=checked]:translate-x-4 data-[state=checked]:bg-[var(--wb-accent-ink)] data-[state=unchecked]:translate-x-0.5"
        )}
      />
    </SwitchPrimitive.Root>
  );
}
