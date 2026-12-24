import { Slot } from "radix-ui";
import type { ComponentPropsWithRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";

const empty = cva(
  "kh-empty-state flex min-w-0 bg-card text-card-foreground font-text",
  {
    variants: {
      variant: {
        page: "flex-col items-center gap-3 px-6 py-8 text-center rounded-scene",
        inline: "flex-row items-center gap-4 p-4 text-start rounded-mini",
      },
    },
    defaultVariants: { variant: "page" },
  },
);

export type EmptyStateProps = ComponentPropsWithRef<"div"> &
  VariantProps<typeof empty>;
export function EmptyStateRoot({ variant, className, ...props }: EmptyStateProps) {
  return (
    <div
      data-slot="empty-state"
      data-variant={variant ?? "page"}
      className={cn(empty({ variant }), className)}
      {...props}
    />
  );
}

/** The drawing slot: a taped sticky note that holds an Icon. Decorative. */
export function EmptyStateIcon({ className, ...props }: ComponentPropsWithRef<"div">) {
  return (
    <div
      aria-hidden="true"
      data-slot="empty-state-icon"
      className={cn(
        "kh-empty-state-icon relative grid shrink-0 place-items-center rounded-mini bg-accent text-accent-foreground shadow-small",
        className,
      )}
      {...props}
    />
  );
}

export function EmptyStateTitle({
  asChild,
  className,
  ...props
}: ComponentPropsWithRef<"h3"> & { asChild?: boolean }) {
  const Heading = asChild ? Slot.Root : "h3";
  return (
    <Heading
      data-slot="empty-state-title"
      className={cn("m-0 font-hand text-2xl font-bold leading-tight rtl:leading-ar", className)}
      {...props}
    />
  );
}

export function EmptyStateDescription({
  className,
  ...props
}: ComponentPropsWithRef<"p">) {
  return (
    <p
      data-slot="empty-state-description"
      className={cn("m-0 max-w-prose text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

export function EmptyStateActions({
  className,
  ...props
}: ComponentPropsWithRef<"div">) {
  return (
    <div
      data-slot="empty-state-actions"
      className={cn("flex flex-wrap items-center justify-center gap-3", className)}
      {...props}
    />
  );
}

export const EmptyState = Object.assign(EmptyStateRoot, {
  Root: EmptyStateRoot,
  Icon: EmptyStateIcon,
  Title: EmptyStateTitle,
  Description: EmptyStateDescription,
  Actions: EmptyStateActions,
});
