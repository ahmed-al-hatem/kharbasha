"use client";
import { Collapsible as Primitive } from "radix-ui";
import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";

const root = cva("kh-collapsible font-text text-foreground rounded-mini", {
  variants: {
    variant: {
      paper: "bg-card text-card-foreground",
      note: "bg-accent text-accent-foreground",
    },
    size: {
      sm: "kh-collapsible-sm text-sm",
      md: "text-base",
      lg: "kh-collapsible-lg text-lg",
    },
  },
  defaultVariants: { variant: "paper", size: "md" },
});
export type CollapsibleProps = ComponentProps<typeof Primitive.Root> &
  VariantProps<typeof root>;
export function CollapsibleRoot({
  variant,
  size,
  className,
  ...props
}: CollapsibleProps) {
  return (
    <Primitive.Root
      className={cn(root({ variant, size }), className)}
      {...props}
    />
  );
}

export function CollapsibleTrigger({
  className,
  ...props
}: ComponentProps<typeof Primitive.Trigger>) {
  return (
    <Primitive.Trigger
      className={cn("kh-collapsible-trigger", className)}
      {...props}
    />
  );
}
export function CollapsibleContent({
  className,
  ...props
}: ComponentProps<typeof Primitive.Content>) {
  return (
    <Primitive.Content
      className={cn("px-optical-18 pb-4", className)}
      {...props}
    />
  );
}
export const Collapsible = Object.assign(CollapsibleRoot, {
  Root: CollapsibleRoot,
  Trigger: CollapsibleTrigger,
  Content: CollapsibleContent,
});
