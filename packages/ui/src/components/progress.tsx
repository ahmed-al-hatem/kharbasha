"use client";
import { Progress as Primitive } from "radix-ui";
import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";

const progress = cva(
  "kh-progress w-full overflow-hidden rounded-full bg-background",
  {
    variants: {
      variant: { reading: "text-red", task: "text-ring" },
      size: { sm: "h-1", md: "h-2", lg: "h-3" },
    },
    defaultVariants: { variant: "reading", size: "sm" },
  },
);
export type ProgressProps = Omit<
  ComponentProps<typeof Primitive.Root>,
  "children" | "asChild"
> &
  VariantProps<typeof progress>;
export function Progress({
  className,
  variant,
  size,
  value,
  max,
  ...props
}: ProgressProps) {
  const limit =
    typeof max === "number" && Number.isFinite(max) && max > 0 ? max : 100;
  const current =
    typeof value === "number" && Number.isFinite(value)
      ? Math.max(0, Math.min(value, limit))
      : null;
  return (
    <Primitive.Root
      {...props}
      max={limit}
      value={current}
      data-slot="progress"
      className={cn(progress({ variant, size }), className)}
    >
      <Primitive.Indicator
        className="kh-progress-fill h-full bg-current"
        style={{
          inlineSize:
            current === null ? undefined : `${(current / limit) * 100}%`,
        }}
      />
    </Primitive.Root>
  );
}
