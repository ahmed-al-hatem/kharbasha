"use client";
import { Checkbox as Primitive } from "radix-ui";
import { Check, Minus } from "lucide-react";
import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";
import { Icon } from "./icon";

export const checkboxVariants = cva(
  "kh-checkbox peer inline-grid shrink-0 place-items-center cursor-pointer rounded-sm border-border bg-input text-input-foreground shadow-pressed disabled:cursor-not-allowed",
  {
    variants: {
      size: { sm: "size-4", md: "size-5", lg: "size-6" },
    },
    defaultVariants: { size: "md" },
  },
);

export type CheckboxProps = ComponentProps<typeof Primitive.Root> &
  VariantProps<typeof checkboxVariants> & {
    invalid?: boolean;
    loading?: boolean;
  };

export function Checkbox({
  size,
  className,
  invalid,
  loading,
  disabled,
  "aria-invalid": ariaInvalid,
  ...props
}: CheckboxProps) {
  const iconSize = size === "lg" ? "md" : "sm";
  return (
    <Primitive.Root
      data-slot="checkbox"
      data-size={size ?? "md"}
      aria-invalid={invalid ?? ariaInvalid}
      aria-busy={loading || undefined}
      disabled={disabled || loading}
      className={cn(checkboxVariants({ size }), className)}
      {...props}
    >
      <Primitive.Indicator className="kh-checkbox-indicator grid size-full place-items-center">
        {props.checked === "indeterminate" ? (
          <Icon icon={Minus} size={iconSize} />
        ) : (
          <Icon icon={Check} size={iconSize} />
        )}
      </Primitive.Indicator>
    </Primitive.Root>
  );
}
