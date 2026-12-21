"use client";

import { Dialog as Primitive } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";
import { useRef, type ComponentProps } from "react";
import { cn } from "../lib/utils";
import { useDirection } from "../providers";

const panel = cva("kh-dialog rounded-paper shadow-dialog text-dialog", {
  variants: {
    variant: {
      paper: "bg-card text-card-foreground",
      note: "bg-accent text-accent-foreground",
    },
    size: { sm: "p-4", md: "kh-dialog-md", lg: "p-8" },
  },
  defaultVariants: { variant: "paper", size: "md" },
});

export type DialogProps = ComponentProps<typeof Primitive.Root>;
export type DialogContentProps = ComponentProps<typeof Primitive.Content> &
  VariantProps<typeof panel> & {
    portalContainer?: ComponentProps<typeof Primitive.Portal>["container"];
    overlayClassName?: string;
    presentation?: "adaptive" | "dialog" | "drawer";
    swipeToClose?: boolean;
  };

function SwipeHandle() {
  const start = useRef<{ x: number; y: number; id: number } | null>(null);
  const closer = useRef<HTMLButtonElement>(null);
  return (
    <div
      className="kh-handle"
      aria-hidden="true"
      onPointerDown={(event) => {
        if (event.isPrimary === false || event.button > 0) return;
        start.current = {
          x: event.clientX,
          y: event.clientY,
          id: event.pointerId,
        };
        event.currentTarget.setPointerCapture?.(event.pointerId);
      }}
      onPointerCancel={() => {
        start.current = null;
      }}
      onPointerUp={(event) => {
        const point = start.current;
        if (!point || point.id !== event.pointerId) return;
        start.current = null;
        const distance = event.clientY - point.y;
        const threshold = event.currentTarget.getBoundingClientRect().height;
        if (
          distance > threshold &&
          distance > Math.abs(event.clientX - point.x)
        )
          closer.current?.click();
      }}
    >
      <Primitive.Close ref={closer} hidden tabIndex={-1} />
    </div>
  );
}

export function DialogContent({
  className,
  variant,
  size,
  dir,
  portalContainer,
  overlayClassName,
  forceMount,
  presentation = "adaptive",
  swipeToClose = true,
  children,
  ...props
}: DialogContentProps) {
  const direction = useDirection(
    dir === "rtl" || dir === "ltr" ? dir : undefined,
  );
  return (
    <Primitive.Portal container={portalContainer} forceMount={forceMount}>
      <Primitive.Overlay
        className={cn("kh-dialog-overlay", overlayClassName)}
      />
      <Primitive.Content
        dir={direction}
        data-presentation={presentation}
        className={cn(panel({ variant, size }), className)}
        {...props}
      >
        {props.asChild ? (
          children
        ) : (
          <>
            {children}
            {presentation !== "dialog" && swipeToClose && <SwipeHandle />}
          </>
        )}
      </Primitive.Content>
    </Primitive.Portal>
  );
}

export function DialogTitle({
  className,
  ...props
}: ComponentProps<typeof Primitive.Title>) {
  return (
    <Primitive.Title
      className={cn(
        "font-hand text-2xl font-bold leading-tight rtl:leading-ar",
        className,
      )}
      {...props}
    />
  );
}

export function DialogDescription({
  className,
  ...props
}: ComponentProps<typeof Primitive.Description>) {
  return <Primitive.Description className={cn("my-3", className)} {...props} />;
}

export const DialogTrigger = Primitive.Trigger;
export const DialogClose = Primitive.Close;

export const Dialog = Object.assign(
  function Dialog(props: DialogProps) {
    return <Primitive.Root {...props} />;
  },
  {
    Root: Primitive.Root,
    Trigger: DialogTrigger,
    Content: DialogContent,
    Title: DialogTitle,
    Description: DialogDescription,
    Close: DialogClose,
  },
);
