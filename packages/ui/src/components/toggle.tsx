"use client";
import { Toggle as Primitive } from "radix-ui";
import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";

export const toggleVariants = cva(
  "kh-toggle inline-flex min-h-touch-target min-w-touch-target cursor-pointer items-center justify-center gap-2 rounded-mini border-border font-text text-dialog leading-normal disabled:cursor-not-allowed",
  {
    variants: {
      variant: {
        default: "bg-secondary text-secondary-foreground shadow-small",
        outline: "bg-transparent text-foreground",
      },
      size: { sm: "px-2 text-sm", md: "px-3" },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
);

export type ToggleProps = ComponentProps<typeof Primitive.Root> &
  VariantProps<typeof toggleVariants>;

/** A two-state button. Icon-only toggles need an aria-label. */
export function Toggle({ variant, size, className, ...props }: ToggleProps) {
  return (
    <Primitive.Root
      data-slot="toggle"
      data-variant={variant ?? "default"}
      className={cn(toggleVariants({ variant, size }), className)}
      {...props}
    />
  );
}
