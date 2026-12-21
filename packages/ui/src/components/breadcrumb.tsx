import { ChevronRight } from "lucide-react";
import { Slot } from "radix-ui";
import type { ComponentPropsWithRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";
import { Icon } from "./icon";

const trail = cva("font-text text-foreground", {
  variants: {
    variant: {
      paper: "bg-background",
      note: "bg-accent text-accent-foreground rounded-mini px-2",
    },
    size: { sm: "text-sm", md: "text-dialog", lg: "text-lg" },
  },
  defaultVariants: { variant: "paper", size: "md" },
});
export type BreadcrumbProps = ComponentPropsWithRef<"nav"> &
  VariantProps<typeof trail>;
export function BreadcrumbRoot({
  size,
  variant,
  className,
  ...props
}: BreadcrumbProps) {
  return (
    <nav
      data-slot="breadcrumb"
      aria-label="Breadcrumb"
      className={cn(trail({ size, variant }), className)}
      {...props}
    />
  );
}
export function BreadcrumbList({
  className,
  ...props
}: ComponentPropsWithRef<"ol">) {
  return (
    <ol
      className={cn("flex flex-wrap items-center gap-2", className)}
      {...props}
    />
  );
}
export function BreadcrumbItem({
  className,
  ...props
}: ComponentPropsWithRef<"li">) {
  return (
    <li
      className={cn(
        "inline-flex min-w-0 items-center gap-2 wrap-anywhere",
        className,
      )}
      {...props}
    />
  );
}
export function BreadcrumbLink({
  asChild,
  className,
  ...props
}: ComponentPropsWithRef<"a"> & { asChild?: boolean }) {
  const Anchor = asChild ? Slot.Root : "a";
  return (
    <Anchor
      className={cn(
        "inline-flex min-h-touch-target items-center underline hover:decoration-wavy active:font-bold",
        className,
      )}
      {...props}
    />
  );
}
export function BreadcrumbPage({
  className,
  ...props
}: ComponentPropsWithRef<"span">) {
  return (
    <span
      aria-current="page"
      className={cn("font-bold", className)}
      {...props}
    />
  );
}
export function BreadcrumbSeparator({
  children,
  ...props
}: ComponentPropsWithRef<"span">) {
  return (
    <span aria-hidden="true" {...props}>
      {children ?? <Icon icon={ChevronRight} directional />}
    </span>
  );
}
export const Breadcrumb = Object.assign(BreadcrumbRoot, {
  Root: BreadcrumbRoot,
  List: BreadcrumbList,
  Item: BreadcrumbItem,
  Link: BreadcrumbLink,
  Page: BreadcrumbPage,
  Separator: BreadcrumbSeparator,
});
