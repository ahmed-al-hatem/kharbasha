import type { ComponentPropsWithRef } from "react";
import { Slot } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";

export const cardVariants = cva(
  "kb-card flex min-w-0 flex-col text-start font-text",
  {
    variants: {
      variant: {
        default: "bg-card text-card-foreground rounded-paper shadow-paper",
        note: "bg-accent text-accent-foreground rounded-paper shadow-dialog",
        outline: "bg-card text-card-foreground rounded-mini border-dashed",
      },
      size: {
        sm: "gap-2 p-4 pb-optical-18",
        md: "gap-3 p-optical-22 pt-5",
        lg: "gap-4 p-optical-22 pt-optical-26",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
);

export type CardProps = ComponentPropsWithRef<"div"> &
  VariantProps<typeof cardVariants> & { asChild?: boolean };
export function Card({
  asChild,
  variant,
  size,
  className,
  ...props
}: CardProps) {
  const Root = asChild ? Slot.Root : "div";
  return (
    <Root
      data-slot="card"
      data-variant={variant ?? "default"}
      data-size={size ?? "md"}
      className={cn(cardVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export function CardHeader({
  className,
  ...props
}: ComponentPropsWithRef<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn("flex flex-col gap-2", className)}
      {...props}
    />
  );
}
export function CardTitle({
  className,
  ...props
}: ComponentPropsWithRef<"h3"> & { asChild?: boolean }) {
  const { asChild, ...rest } = props;
  const Root = asChild ? Slot.Root : "h3";
  return (
    <Root
      data-slot="card-title"
      className={cn(
        "font-hand text-2xl font-bold leading-title rtl:leading-ar",
        className,
      )}
      {...rest}
    />
  );
}
export function CardDescription({
  className,
  ...props
}: ComponentPropsWithRef<"p">) {
  return (
    <p
      data-slot="card-description"
      className={cn("text-mini rtl:leading-ar", className)}
      {...props}
    />
  );
}
export function CardContent({
  className,
  ...props
}: ComponentPropsWithRef<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("min-w-0", className)}
      {...props}
    />
  );
}
export function CardFooter({
  className,
  ...props
}: ComponentPropsWithRef<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn("mt-auto flex flex-wrap items-center gap-3", className)}
      {...props}
    />
  );
}
