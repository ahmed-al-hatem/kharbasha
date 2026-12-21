"use client";
import { ScrollArea as Primitive } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "../lib/utils";

const frame = cva("relative min-w-0 kh-scroll", {
  variants: {
    variant: { paper: "rounded-mini bg-card text-card-foreground", plain: "" },
    size: { sm: "text-sm", md: "text-base", lg: "text-lg" },
  },
  defaultVariants: { variant: "paper", size: "md" },
});
export type ScrollAreaProps = Omit<
  ComponentProps<typeof Primitive.Root>,
  "asChild"
> &
  VariantProps<typeof frame> & {
    label: string;
    orientation?: "vertical" | "horizontal" | "both";
    viewportProps?: Omit<
      ComponentProps<typeof Primitive.Viewport>,
      "asChild" | "children"
    >;
  };
function Track({ orientation }: { orientation: "vertical" | "horizontal" }) {
  return (
    <Primitive.Scrollbar
      orientation={orientation}
      className={cn(
        "flex touch-none select-none bg-background p-1",
        orientation === "vertical" ? "w-4" : "h-4 flex-col",
      )}
    >
      <Primitive.Thumb className="relative flex-1 rounded-full bg-foreground" />
    </Primitive.Scrollbar>
  );
}
export function ScrollArea({
  children,
  variant,
  size,
  className,
  label,
  orientation = "vertical",
  viewportProps,
  type = "auto",
  ...props
}: ScrollAreaProps) {
  return (
    <Primitive.Root
      {...props}
      data-slot="scroll-area"
      type={type}
      data-orientation={orientation}
      className={cn(frame({ variant, size }), className)}
    >
      <Primitive.Viewport
        tabIndex={0}
        role="region"
        aria-label={label}
        {...viewportProps}
        className={cn("size-full", viewportProps?.className)}
      >
        {children}
      </Primitive.Viewport>
      {orientation !== "horizontal" && <Track orientation="vertical" />}
      {orientation !== "vertical" && <Track orientation="horizontal" />}
      {orientation === "both" && <Primitive.Corner />}
    </Primitive.Root>
  );
}
