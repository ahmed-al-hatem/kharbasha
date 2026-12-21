import type { ComponentPropsWithRef } from "react";
import { Separator as Primitive } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";

export const separatorVariants = cva("kh-separator shrink-0", {
  variants: {
    variant: { default: "border-dashed", solid: "border-solid" },
    size: {
      sm: "kh-separator-thin",
      md: "kh-separator-normal",
      lg: "kh-separator-bold",
    },
    decorative: { true: "border-faint", false: "border-border" },
  },
  defaultVariants: { variant: "default", size: "md", decorative: true },
});
export type SeparatorProps = ComponentPropsWithRef<typeof Primitive.Root> &
  Omit<VariantProps<typeof separatorVariants>, "decorative">;
export function Separator({
  orientation = "horizontal",
  decorative = true,
  variant,
  size,
  className,
  ...props
}: SeparatorProps) {
  return (
    <Primitive.Root
      data-slot="separator"
      data-size={size ?? "md"}
      data-variant={variant ?? "default"}
      orientation={orientation}
      decorative={decorative}
      className={cn(
        separatorVariants({ variant, size, decorative }),
        className,
      )}
      {...props}
    />
  );
}
