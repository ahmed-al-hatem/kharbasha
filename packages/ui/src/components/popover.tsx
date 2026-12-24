"use client";
import { Popover as Primitive } from "radix-ui";
import { X } from "lucide-react";
import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";
import { useLocale } from "../lib/locale";
import { useDirection } from "../providers";
import { Icon } from "./icon";

export const popoverPanel = cva(
  "kh-popover rounded-mini shadow-paper font-text text-dialog outline-none",
  {
    variants: {
      variant: {
        paper: "bg-popover text-popover-foreground",
        note: "bg-accent text-accent-foreground",
      },
      size: { sm: "p-3", md: "p-4", lg: "p-6" },
    },
    defaultVariants: { variant: "paper", size: "md" },
  },
);

export type PopoverContentProps = ComponentProps<typeof Primitive.Content> &
  VariantProps<typeof popoverPanel> & {
    portalContainer?: ComponentProps<typeof Primitive.Portal>["container"];
    /** Draws a tail toward the trigger. */
    arrow?: boolean;
  };

export function PopoverContent({
  className,
  variant,
  size,
  dir,
  sideOffset = 8,
  align = "start",
  arrow = false,
  portalContainer,
  forceMount,
  children,
  ...props
}: PopoverContentProps) {
  const direction = useDirection(dir === "rtl" || dir === "ltr" ? dir : undefined);
  return (
    <Primitive.Portal container={portalContainer} forceMount={forceMount}>
      <Primitive.Content
        data-slot="popover-content"
        data-variant={variant ?? "paper"}
        dir={direction}
        sideOffset={sideOffset}
        align={align}
        forceMount={forceMount}
        className={cn(popoverPanel({ variant, size }), className)}
        {...props}
      >
        {children}
        {arrow && <Primitive.Arrow className="kh-popover-arrow" width={16} height={8} />}
      </Primitive.Content>
    </Primitive.Portal>
  );
}

/** An icon button in the panel's inline-end corner that closes it. */
export function PopoverClose({
  className,
  children,
  ...props
}: ComponentProps<typeof Primitive.Close>) {
  const { messages } = useLocale();
  if (children || props.asChild)
    return <Primitive.Close className={className} {...props}>{children}</Primitive.Close>;
  return (
    <Primitive.Close
      aria-label={messages.close}
      className={cn(
        "kh-popover-close absolute top-2 end-2 inline-grid size-touch-target cursor-pointer place-items-center rounded-mini text-current",
        className,
      )}
      {...props}
    >
      <Icon icon={X} />
    </Primitive.Close>
  );
}

export const PopoverTrigger = Primitive.Trigger;
export const PopoverAnchor = Primitive.Anchor;

export const Popover = Object.assign(
  function Popover(props: ComponentProps<typeof Primitive.Root>) {
    return <Primitive.Root {...props} />;
  },
  {
    Root: Primitive.Root,
    Trigger: PopoverTrigger,
    Anchor: PopoverAnchor,
    Content: PopoverContent,
    Close: PopoverClose,
  },
);
