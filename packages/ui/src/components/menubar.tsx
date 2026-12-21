"use client";
import { Menubar as Primitive } from "radix-ui";
import { ChevronRight } from "lucide-react";
import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";
import { Icon } from "./icon";

const bar = cva("flex flex-wrap gap-1 rounded-mini font-text font-medium", {
  variants: {
    variant: {
      paper: "bg-card text-card-foreground shadow-small",
      note: "bg-accent text-accent-foreground",
    },
    size: { sm: "text-sm", md: "text-dialog", lg: "text-lg" },
  },
  defaultVariants: { variant: "paper", size: "md" },
});
const action =
  "kh-menu-action flex min-h-touch-target cursor-pointer items-center gap-2 rounded-lg px-optical-10 py-1 text-start data-disabled:line-through data-disabled:cursor-not-allowed";
const panel =
  "kh-menu-panel rounded-mini bg-popover text-popover-foreground p-2 shadow-paper font-text text-dialog";
export type MenubarProps = ComponentProps<typeof Primitive.Root> &
  VariantProps<typeof bar>;
export function MenubarRoot({
  size,
  variant,
  className,
  ...props
}: MenubarProps) {
  return (
    <Primitive.Root
      className={cn(bar({ variant, size }), className)}
      {...props}
    />
  );
}
export function MenubarTrigger({
  className,
  ...props
}: ComponentProps<typeof Primitive.Trigger>) {
  return <Primitive.Trigger className={cn(action, className)} {...props} />;
}
type PortalProps = {
  portalContainer?: ComponentProps<typeof Primitive.Portal>["container"];
};
export function MenubarContent({
  className,
  portalContainer,
  forceMount,
  ...props
}: ComponentProps<typeof Primitive.Content> & PortalProps) {
  return (
    <Primitive.Portal forceMount={forceMount} container={portalContainer}>
      <Primitive.Content
        forceMount={forceMount}
        align="start"
        className={cn(panel, className)}
        {...props}
      />
    </Primitive.Portal>
  );
}
export function MenubarItem({
  className,
  ...props
}: ComponentProps<typeof Primitive.Item>) {
  return <Primitive.Item className={cn(action, className)} {...props} />;
}
export function MenubarSubTrigger({
  className,
  asChild,
  children,
  ...props
}: ComponentProps<typeof Primitive.SubTrigger>) {
  return (
    <Primitive.SubTrigger
      className={cn(action, "justify-between", className)}
      asChild={asChild}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          {children}
          <Icon icon={ChevronRight} directional />
        </>
      )}
    </Primitive.SubTrigger>
  );
}
export function MenubarSubContent({
  className,
  portalContainer,
  forceMount,
  ...props
}: ComponentProps<typeof Primitive.SubContent> & PortalProps) {
  return (
    <Primitive.Portal forceMount={forceMount} container={portalContainer}>
      <Primitive.SubContent
        forceMount={forceMount}
        className={cn(panel, className)}
        {...props}
      />
    </Primitive.Portal>
  );
}
export function MenubarMenu(props: ComponentProps<typeof Primitive.Menu>) {
  return <Primitive.Menu {...props} />;
}

export function MenubarSub(props: ComponentProps<typeof Primitive.Sub>) {
  return <Primitive.Sub {...props} />;
}

export const Menubar = Object.assign(MenubarRoot, {
  Root: MenubarRoot,
  Menu: MenubarMenu,
  Trigger: MenubarTrigger,
  Content: MenubarContent,
  Item: MenubarItem,
  Sub: MenubarSub,
  SubTrigger: MenubarSubTrigger,
  SubContent: MenubarSubContent,
});
