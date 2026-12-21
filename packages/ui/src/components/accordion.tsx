"use client";
import { Accordion as Primitive } from "radix-ui";
import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";

const root = cva("kh-accordion font-text text-foreground rounded-mini", {
  variants: {
    variant: {
      paper: "bg-card text-card-foreground",
      note: "bg-accent text-accent-foreground",
    },
    size: {
      sm: "kh-accordion-sm text-sm",
      md: "text-base",
      lg: "kh-accordion-lg text-lg",
    },
  },
  defaultVariants: { variant: "paper", size: "md" },
});
export type AccordionProps = ComponentProps<typeof Primitive.Root> &
  VariantProps<typeof root>;
export function AccordionRoot({
  variant,
  size,
  className,
  ...props
}: AccordionProps) {
  return (
    <Primitive.Root
      className={cn(root({ variant, size }), className)}
      {...props}
    />
  );
}
export function AccordionItem({
  className,
  ...props
}: ComponentProps<typeof Primitive.Item>) {
  return (
    <Primitive.Item className={cn("rounded-mini", className)} {...props} />
  );
}
export function AccordionTrigger({
  className,
  ...props
}: ComponentProps<typeof Primitive.Trigger>) {
  return (
    <Primitive.Header>
      <Primitive.Trigger
        className={cn("kh-accordion-trigger", className)}
        {...props}
      />
    </Primitive.Header>
  );
}
export function AccordionContent({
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
export const Accordion = Object.assign(AccordionRoot, {
  Root: AccordionRoot,
  Item: AccordionItem,
  Trigger: AccordionTrigger,
  Content: AccordionContent,
});
