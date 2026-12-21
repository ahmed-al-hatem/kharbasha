"use client";
import { Label as Primitive } from "radix-ui";
import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";

export const labelVariants = cva(
  "kh-label inline-flex items-center gap-1 font-text font-semibold text-foreground leading-normal select-none rtl:leading-ar",
  {
    variants: {
      size: { sm: "text-sm", md: "text-base", lg: "text-lg" },
    },
    defaultVariants: { size: "md" },
  },
);

export type LabelProps = ComponentProps<typeof Primitive.Root> &
  VariantProps<typeof labelVariants> & {
    /** Shows a visual marker. Keep `required` on the control itself. */
    required?: boolean;
    disabled?: boolean;
  };

export function Label({
  size,
  required,
  disabled,
  className,
  children,
  ...props
}: LabelProps) {
  return (
    <Primitive.Root
      data-slot="label"
      data-disabled={disabled ? "" : undefined}
      className={cn(labelVariants({ size }), className)}
      {...props}
    >
      {children}
      {required && (
        <span aria-hidden="true" className="kh-label-required text-destructive">
          *
        </span>
      )}
    </Primitive.Root>
  );
}
