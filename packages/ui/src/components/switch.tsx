"use client";
import { Switch as Primitive } from "radix-ui";
import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";

export const switchVariants = cva(
  "kh-switch inline-flex shrink-0 items-center cursor-pointer rounded-full border-border bg-muted p-0.5 shadow-pressed disabled:cursor-not-allowed",
  {
    variants: {
      size: {
        sm: "h-5 w-9",
        md: "h-6 w-11",
        lg: "h-7 w-13",
      },
    },
    defaultVariants: { size: "md" },
  },
);

export type SwitchProps = ComponentProps<typeof Primitive.Root> &
  VariantProps<typeof switchVariants> & {
    invalid?: boolean;
    loading?: boolean;
  };

export function Switch({
  size,
  className,
  invalid,
  loading,
  disabled,
  "aria-invalid": ariaInvalid,
  ...props
}: SwitchProps) {
  return (
    <Primitive.Root
      data-slot="switch"
      data-size={size ?? "md"}
      aria-invalid={invalid ?? ariaInvalid}
      aria-busy={loading || undefined}
      disabled={disabled || loading}
      className={cn(switchVariants({ size }), className)}
      {...props}
    >
      <Primitive.Thumb className="kh-switch-thumb block aspect-square h-full rounded-circle bg-card" />
    </Primitive.Root>
  );
}
