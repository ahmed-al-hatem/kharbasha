"use client";
import { Collapsible as Primitive } from "radix-ui";
import { useState, useEffect, type ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";

const rail = cva("flex min-w-0 flex-col gap-2 rounded-mini text-start", {
  variants: {
    variant: {
      paper: "bg-card text-card-foreground shadow-paper",
      note: "bg-accent text-accent-foreground shadow-small",
    },
    size: { sm: "p-2 text-sm", md: "p-3 text-base", lg: "p-4 text-lg" },
  },
  defaultVariants: { variant: "paper", size: "md" },
});

export type SidebarProps = ComponentProps<typeof Primitive.Root> &
  VariantProps<typeof rail>;

export function SidebarRoot({
  variant,
  size,
  className,
  open,
  defaultOpen,
  onOpenChange,
  ...props
}: SidebarProps) {
  const [expanded, setExpanded] = useState(defaultOpen ?? true);
  // Responsive mode: open on wide screens, collapsed below paper-900. Until
  // the effect below reads the media query, CSS hides the content on narrow
  // screens so the server render does not flash open and shift the page.
  const responsive = open === undefined && defaultOpen === undefined;
  const [pending, setPending] = useState(responsive);
  useEffect(() => {
    if (!responsive || !window.matchMedia) {
      setPending(false);
      return;
    }
    const width = getComputedStyle(document.documentElement)
      .getPropertyValue("--breakpoint-paper-900")
      .trim();
    if (!width) {
      setPending(false);
      return;
    }
    const mq = window.matchMedia("(max-width: " + width + ")");
    const sync = () => setExpanded(!mq.matches);
    sync();
    setPending(false);
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [responsive]);
  return (
    <Primitive.Root
      {...props}
      data-slot="sidebar"
      data-pending={pending ? "" : undefined}
      open={open ?? expanded}
      onOpenChange={(value) => {
        if (open === undefined) setExpanded(value);
        onOpenChange?.(value);
      }}
      className={cn(rail({ variant, size }), "group/sidebar", className)}
    />
  );
}
export function SidebarTrigger({
  className,
  ...props
}: ComponentProps<typeof Primitive.Trigger>) {
  return (
    <Primitive.Trigger
      {...props}
      className={cn(
        "min-h-touch-target cursor-pointer rounded-md px-3 text-start font-bold hover:underline disabled:cursor-not-allowed disabled:line-through",
        className,
      )}
    />
  );
}
export function SidebarContent({
  className,
  ...props
}: ComponentProps<typeof Primitive.Content>) {
  return (
    <Primitive.Content
      {...props}
      className={cn(
        "flex flex-col gap-2 px-3 pb-2 max-paper-900:group-data-pending/sidebar:hidden",
        className,
      )}
    />
  );
}
export const Sidebar = Object.assign(SidebarRoot, {
  Root: SidebarRoot,
  Trigger: SidebarTrigger,
  Content: SidebarContent,
});
