import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-45 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--wb-accent)] text-[var(--wb-accent-ink)] font-semibold hover:opacity-90",
        destructive:
          "bg-[var(--wb-fail)] text-white hover:opacity-90",
        outline:
          "border border-[var(--wb-hairline)] bg-[var(--wb-panel)] text-[var(--wb-ink)] hover:border-[var(--wb-muted)]",
        secondary:
          "bg-[var(--wb-elevated)] text-[var(--wb-ink)] hover:opacity-90",
        ghost:
          "text-[var(--wb-muted)] hover:bg-[var(--wb-elevated)] hover:text-[var(--wb-ink)]",
        link: "text-[var(--wb-accent)] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded px-3 text-xs",
        lg: "h-10 rounded px-6",
        icon: "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  };

export function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { buttonVariants };
