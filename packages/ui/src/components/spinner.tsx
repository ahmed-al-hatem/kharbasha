"use client";
import type { ComponentPropsWithRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";
import { useLocale } from "../lib/locale";

export const spinnerVariants = cva(
  "kh-spinner inline-block shrink-0 align-middle",
  {
    variants: {
      size: { sm: "kh-spinner-sm", md: "kh-spinner-md", lg: "kh-spinner-lg" },
      tone: {
        ink: "text-foreground",
        muted: "text-muted-foreground",
        link: "text-ring",
        current: "",
      },
    },
    defaultVariants: { size: "md", tone: "current" },
  },
);

export type SpinnerProps = Omit<ComponentPropsWithRef<"span">, "children"> &
  VariantProps<typeof spinnerVariants> & {
    /** Accessible name. Defaults to the localized "Loading". */
    label?: string;
    /** Hide from assistive technology when nearby text already says it is loading. */
    decorative?: boolean;
  };

export function Spinner({
  size,
  tone,
  label,
  decorative,
  className,
  ...props
}: SpinnerProps) {
  const { messages } = useLocale();
  const a11y = decorative
    ? { "aria-hidden": true as const }
    : { role: "status", "aria-label": label ?? messages.loading };
  return (
    <span
      data-slot="spinner"
      data-size={size ?? "md"}
      className={cn(spinnerVariants({ size, tone }), className)}
      {...a11y}
      {...props}
    >
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
        <path
          className="kh-spinner-track"
          d="M12 2.6c5.4-.2 9.5 4 9.4 9.2-.1 5.3-4.4 9.5-9.6 9.4C6.6 21.1 2.5 16.8 2.7 11.6 2.9 6.9 6.4 3.2 11 2.7"
        />
        <path
          className="kh-spinner-stroke"
          d="M12 2.6c5.4-.2 9.5 4 9.4 9.2"
        />
      </svg>
    </span>
  );
}
