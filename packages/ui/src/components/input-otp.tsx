"use client";
import type { ComponentPropsWithRef, CSSProperties } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";

const cells = cva(
  "kh-otp relative inline-grid max-w-full font-mono text-input-foreground",
  {
    variants: {
      variant: { paper: "kh-otp-paper", marker: "kh-otp-marker" },
      size: {
        sm: "text-base kh-otp-sm",
        md: "text-lg",
        lg: "text-xl kh-otp-lg",
      },
    },
    defaultVariants: { size: "md", variant: "paper" },
  },
);
export type InputOTPProps = Omit<
  ComponentPropsWithRef<"input">,
  "children" | "type" | "size" | "value" | "defaultValue" | "dir"
> &
  VariantProps<typeof cells> & {
    maxLength?: number;
    value?: string;
    defaultValue?: string;
    invalid?: boolean;
    loading?: boolean;
    onValueChange?: (code: string) => void;
  };
function digits(raw: string, count: number) {
  return raw
    .replace(/[٠-٩۰-۹]/g, (c) => String(c.charCodeAt(0) % 16))
    .replace(/[^0-9]/g, "")
    .slice(0, count);
}
export function InputOTP({
  maxLength = 6,
  value,
  defaultValue,
  onValueChange,
  onChange,
  variant,
  size,
  className,
  loading,
  disabled,
  invalid,
  readOnly,
  onPaste,
  ...props
}: InputOTPProps) {
  if (!Number.isInteger(maxLength) || maxLength < 1 || maxLength > 12)
    throw new RangeError("Use one to twelve OTP cells");
  const error = invalid ?? props["aria-invalid"];
  return (
    <span
      dir="ltr"
      className={cn(cells({ variant, size }), className)}
      data-slot="input-otp"
      style={{ "--otp-count": maxLength } as CSSProperties}
    >
      <input
        autoComplete="one-time-code"
        inputMode="numeric"
        pattern={`[0-9]{${maxLength}}`}
        {...props}
        type="text"
        dir="ltr"
        aria-invalid={error}
        disabled={disabled}
        aria-busy={loading || undefined}
        readOnly={loading || readOnly}
        data-state={
          disabled
            ? "disabled"
            : loading
              ? "loading"
              : error && error !== "false"
                ? "invalid"
                : readOnly
                  ? "read-only"
                  : "idle"
        }
        data-disabled={disabled ? "" : undefined}
        value={value === undefined ? undefined : digits(value, maxLength)}
        defaultValue={
          defaultValue === undefined
            ? undefined
            : digits(defaultValue, maxLength)
        }
        onChange={(e) => {
          const el = e.currentTarget,
            normalized = digits(el.value, maxLength);
          if (normalized !== el.value) el.value = normalized;
          onChange?.(e);
          onValueChange?.(normalized);
        }}
        onPaste={(e) => {
          onPaste?.(e);
          if (e.defaultPrevented || readOnly || disabled || loading) return;
          const raw = e.clipboardData.getData("text");
          if (digits(raw, maxLength).length === maxLength)
            e.currentTarget.select();
        }}
      />
      {Array.from({ length: maxLength }, (_, i) => (
        <span key={i} aria-hidden="true" />
      ))}
    </span>
  );
}
