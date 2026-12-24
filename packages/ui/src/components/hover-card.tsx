"use client";
import { HoverCard as Primitive } from "radix-ui";
import type { ComponentProps } from "react";
import type { VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";
import { useDirection } from "../providers";
import { popoverPanel } from "./popover";

export type HoverCardProps = ComponentProps<typeof Primitive.Root>;
export function HoverCardRoot({
  openDelay = 500,
  closeDelay = 300,
  ...props
}: HoverCardProps) {
  return <Primitive.Root openDelay={openDelay} closeDelay={closeDelay} {...props} />;
}

export type HoverCardContentProps = ComponentProps<typeof Primitive.Content> &
  VariantProps<typeof popoverPanel> & {
    portalContainer?: ComponentProps<typeof Primitive.Portal>["container"];
    /** The strip of tape that marks a preview. */
    tape?: boolean;
  };

/** A preview only: keep anything people must reach elsewhere on the page too. */
export function HoverCardContent({
  className,
  variant,
  size,
  dir,
  sideOffset = 8,
  align = "start",
  tape = true,
  portalContainer,
  forceMount,
  children,
  ...props
}: HoverCardContentProps) {
  const direction = useDirection(dir === "rtl" || dir === "ltr" ? dir : undefined);
  return (
    <Primitive.Portal container={portalContainer} forceMount={forceMount}>
      <Primitive.Content
        data-slot="hover-card-content"
        dir={direction}
        sideOffset={sideOffset}
        align={align}
        forceMount={forceMount}
        className={cn(popoverPanel({ variant, size }), "kh-hover-card", className)}
        {...props}
      >
        {tape && <span className="kh-hover-card-tape" aria-hidden="true" />}
        {children}
      </Primitive.Content>
    </Primitive.Portal>
  );
}

export const HoverCardTrigger = Primitive.Trigger;

export const HoverCard = Object.assign(HoverCardRoot, {
  Root: HoverCardRoot,
  Trigger: HoverCardTrigger,
  Content: HoverCardContent,
});
