"use client";

import type { ComponentPropsWithRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";

export const inputVariants = cva(
  "kh-input w-full min-w-0 min-h-touch-target border-border bg-input font-text text-input-foreground leading-body placeholder:text-muted-foreground disabled:cursor-not-allowed",
  {
    variants: {
      variant: {
        paper: "rounded-paper shadow-small",
        compact: "rounded-mini",
      },
      size: {
        sm: "py-optical-6 ps-3 pe-3 text-base",
        md: "py-2 ps-4 pe-4 text-base",
        lg: "py-optical-10 ps-5 pe-5 text-lg",
      },
    },
    defaultVariants: { variant: "paper", size: "md" },
  },
);

export type InputProps = Omit<
  ComponentPropsWithRef<"input">,
  "size" | "children"
> &
  VariantProps<typeof inputVariants> & {
    htmlSize?: number;
    onValueChange?: (value: string) => void;
    loading?: boolean;
    invalid?: boolean;
  };

export function Input({
  variant,
  size,
  htmlSize,
  className,
  onValueChange,
  onChange,
  disabled,
  readOnly,
  loading,
  invalid,
  "aria-invalid": ariaInvalid,
  ...props
}: InputProps) {
  const error = invalid ?? ariaInvalid;
  const hasError = !!error && error !== "false";
  return (
    <input
      data-slot="input"
      data-state={
        disabled
          ? "disabled"
          : loading
            ? "loading"
            : hasError
              ? "invalid"
              : readOnly
                ? "read-only"
                : "idle"
      }
      data-disabled={disabled ? "" : undefined}
      aria-busy={loading || undefined}
      aria-invalid={error}
      disabled={disabled}
      readOnly={loading || readOnly}
      size={htmlSize}
      className={cn(inputVariants({ variant, size }), className)}
      onChange={(event) => {
        const next = event.currentTarget.value;
        onChange?.(event);
        onValueChange?.(next);
      }}
      {...props}
    />
  );
}
