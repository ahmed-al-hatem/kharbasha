import { Slot } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithRef } from "react";
import { cn } from "../lib/utils";

const kbd = cva(
  "kh-kbd inline-flex items-center whitespace-nowrap font-mono leading-normal rtl:leading-ar",
  {
    variants: {
      variant: {
        key: "kh-key bg-secondary text-secondary-foreground",
        flat: "rounded-sm bg-accent text-accent-foreground",
      },
      size: {
        sm: "text-xs px-1",
        md: "text-chip kh-key-md",
        lg: "text-base px-2 py-1",
      },
    },
    defaultVariants: { variant: "key", size: "md" },
  },
);
export type KbdProps = ComponentPropsWithRef<"kbd"> &
  VariantProps<typeof kbd> & { asChild?: boolean };
export function Kbd({
  variant,
  size,
  asChild,
  dir = "auto",
  className,
  ...props
}: KbdProps) {
  const Root = asChild ? Slot.Root : "kbd";
  return (
    <Root
      {...props}
      data-slot="kbd"
      dir={dir}
      className={cn(kbd({ size, variant }), className)}
    />
  );
}

export function KbdGroup({
  dir = "ltr",
  className,
  ...props
}: ComponentPropsWithRef<"span">) {
  return (
    <span
      {...props}
      dir={dir}
      className={cn("inline-flex flex-wrap items-center gap-1", className)}
    />
  );
}
