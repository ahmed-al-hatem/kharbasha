import type { ComponentPropsWithRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";

export const skeletonVariants = cva("kh-skeleton block bg-muted", {
  variants: {
    shape: {
      text: "h-4 w-full rounded-sm",
      block: "h-space-16 w-full rounded-mini",
      circle: "size-space-12 rounded-circle",
    },
  },
  defaultVariants: { shape: "text" },
});

export type SkeletonProps = ComponentPropsWithRef<"span"> &
  VariantProps<typeof skeletonVariants>;

/**
 * Placeholder shape while content loads. It is hidden from assistive
 * technology: mark the loading region with aria-busy and announce progress
 * with a Spinner or status text instead.
 */
export function Skeleton({ shape, className, ...props }: SkeletonProps) {
  return (
    <span
      aria-hidden="true"
      data-slot="skeleton"
      data-shape={shape ?? "text"}
      className={cn(skeletonVariants({ shape }), className)}
      {...props}
    />
  );
}
