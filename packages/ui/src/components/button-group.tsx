import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithRef } from "react";
import { Slot } from "radix-ui";
import { cn } from "../lib/utils";

const group = cva("kh-button-group inline-flex max-w-full items-stretch", {
  variants: {
    variant: { joined: "rounded-mini shadow-small", spaced: "flex-wrap" },
    size: { sm: "gap-2", md: "gap-3", lg: "gap-4" },
    orientation: { horizontal: "flex-row", vertical: "flex-col" },
  },
  defaultVariants: { variant: "spaced", size: "md", orientation: "horizontal" },
});
export type ButtonGroupProps = ComponentPropsWithRef<"div"> &
  VariantProps<typeof group> & { asChild?: boolean };
export function ButtonGroup({
  orientation = "horizontal",
  size,
  variant = "spaced",
  className,
  asChild,
  ...props
}: ButtonGroupProps) {
  const Root = asChild ? Slot.Root : "div";
  return (
    <Root
      role="group"
      data-slot="button-group"
      data-variant={variant}
      data-orientation={orientation}
      className={cn(group({ variant, size, orientation }), className)}
      {...props}
    />
  );
}
