"use client";
import { NavigationMenu as Primitive } from "radix-ui";
import { ChevronDown } from "lucide-react";
import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";
import { Icon } from "./icon";

const nav = cva("relative max-w-full font-text font-medium text-foreground", {
  variants: {
    variant: {
      paper: "bg-background",
      note: "bg-accent text-accent-foreground rounded-mini p-2",
    },
    size: { sm: "text-sm", md: "text-dialog", lg: "text-lg" },
  },
  defaultVariants: { variant: "paper", size: "md" },
});
const control =
  "inline-flex min-h-touch-target items-center gap-optical-6 rounded-lg px-optical-10 py-1 hover:bg-primary hover:text-primary-foreground active:underline";
export type NavigationMenuProps = ComponentProps<typeof Primitive.Root> &
  VariantProps<typeof nav>;
export function NavigationMenuRoot({
  size,
  variant,
  className,
  ...props
}: NavigationMenuProps) {
  return (
    <Primitive.Root
      className={cn(nav({ variant, size }), className)}
      {...props}
    />
  );
}
export function NavigationMenuList({
  className,
  ...props
}: ComponentProps<typeof Primitive.List>) {
  return (
    <Primitive.List
      className={cn("kh-navigation-list flex flex-wrap gap-1", className)}
      {...props}
    />
  );
}
export function NavigationMenuTrigger({
  className,
  children,
  asChild,
  ...props
}: ComponentProps<typeof Primitive.Trigger>) {
  return (
    <Primitive.Trigger
      asChild={asChild}
      className={cn(
        control,
        "kh-navigation-trigger cursor-pointer disabled:cursor-not-allowed disabled:line-through",
        className,
      )}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          {children}
          <Icon icon={ChevronDown} />
        </>
      )}
    </Primitive.Trigger>
  );
}
export function NavigationMenuLink({
  className,
  ...props
}: ComponentProps<typeof Primitive.Link>) {
  return (
    <Primitive.Link
      className={cn(
        control,
        "data-active:font-bold data-active:underline",
        className,
      )}
      {...props}
    />
  );
}
export function NavigationMenuContent({
  className,
  ...props
}: ComponentProps<typeof Primitive.Content>) {
  return (
    <Primitive.Content
      className={cn(
        "kh-navigation-content flex flex-wrap gap-2 rounded-mini bg-popover p-3 text-popover-foreground shadow-paper",
        className,
      )}
      {...props}
    />
  );
}
export const NavigationMenu = Object.assign(NavigationMenuRoot, {
  Root: NavigationMenuRoot,
  List: NavigationMenuList,
  Item: Primitive.Item,
  Trigger: NavigationMenuTrigger,
  Content: NavigationMenuContent,
  Link: NavigationMenuLink,
});
