"use client";

import * as React from "react";
import * as SliderPrimitive from "@radix-ui/react-slider";
import { cn } from "@/lib/utils";

export function Slider({
  className,
  ...props
}: React.ComponentProps<typeof SliderPrimitive.Root>) {
  return (
    <SliderPrimitive.Root
      data-slot="slider"
      className={cn(
        "relative flex w-full touch-none select-none items-center",
        className
      )}
      {...props}
    >
      <SliderPrimitive.Track className="relative h-1.5 w-full grow overflow-hidden rounded-full bg-[var(--wb-hairline)]">
        <SliderPrimitive.Range className="absolute h-full bg-[var(--wb-accent)]" />
      </SliderPrimitive.Track>
      <SliderPrimitive.Thumb className="block size-4 rounded-full border-2 border-[var(--wb-accent)] bg-[var(--wb-panel)] shadow-sm transition-transform focus-visible:outline-2 focus-visible:outline-[var(--wb-accent)]" />
    </SliderPrimitive.Root>
  );
}
