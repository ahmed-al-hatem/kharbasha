import type { ComponentPropsWithRef } from "react";
import { Slot } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";

export const badgeVariants = cva(
  "kb-badge inline-flex w-fit items-center gap-1 font-text font-semibold rtl:leading-ar",
  {
    variants: {
      variant: {
        default: "rounded-full bg-primary text-primary-foreground",
        outline: "rounded-full bg-card text-card-foreground",
        success: "rounded-full bg-success text-success-foreground",
        warning: "rounded-full bg-warning text-warning-foreground",
        info: "rounded-full bg-info text-info-foreground",
        error: "rounded-full bg-error text-error-foreground",
        destructive:
          "rounded-sm bg-destructive text-destructive-foreground uppercase font-bold tracking-stamp rtl:tracking-normal",
      },
      size: {
        sm: "px-2 py-1 text-xs",
        md: "px-optical-10 py-optical-6",
        lg: "px-3 py-optical-6 text-mini",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
);

export type BadgeProps = ComponentPropsWithRef<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean };
export function Badge({
  asChild,
  variant,
  size,
  className,
  ...props
}: BadgeProps) {
  const Root = asChild ? Slot.Root : "span";
  return (
    <Root
      data-slot="badge"
      data-size={size ?? "md"}
      data-variant={variant ?? "default"}
      className={cn(badgeVariants({ variant, size }), className)}
      {...props}
    />
  );
}
