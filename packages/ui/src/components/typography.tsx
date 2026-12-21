import { Slot } from "radix-ui";
import { createElement, type HTMLAttributes, type Ref } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";

const elements = {
  hero: "h1",
  chapter: "h2",
  title: "h3",
  body: "p",
  lead: "p",
  caption: "small",
  code: "code",
  marker: "mark",
} as const;
const type = cva("wrap-anywhere rtl:leading-ar", {
  variants: {
    variant: {
      hero: "font-hand font-bold text-hero tracking-hero rtl:tracking-normal",
      chapter: "font-hand font-bold text-chapter",
      title: "font-hand font-bold text-step",
      body: "font-text text-base",
      lead: "font-text text-lead",
      caption: "font-text text-sm text-muted-foreground",
      code: "font-mono text-code rounded-sm px-1 bg-accent text-accent-foreground",
      marker: "bg-primary text-primary-foreground",
    },
    size: { sm: "text-sm", md: "text-base", lg: "text-lg" },
  },
  defaultVariants: { variant: "body" },
});
export type TypographyProps = HTMLAttributes<HTMLElement> & {
  ref?: Ref<HTMLElement>;
} & VariantProps<typeof type> & { asChild?: boolean };
export function Typography({
  asChild,
  variant,
  size,
  className,
  ...props
}: TypographyProps) {
  const tag = variant ?? "body";
  const Component = asChild ? Slot.Root : elements[tag];
  const attributes = {
    ...props,
    "data-slot": "typography",
    "data-variant": tag,
    className: cn(type({ variant: tag, size }), className),
  };
  return createElement(Component, attributes);
}
