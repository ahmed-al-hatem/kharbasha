"use client";
import { AlertDialog as Primitive } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "../lib/utils";
import { useDirection } from "../providers";
import { buttonVariants } from "./button";

export type AlertDialogContentProps = ComponentProps<typeof Primitive.Content> & {
  portalContainer?: ComponentProps<typeof Primitive.Portal>["container"];
  overlayClassName?: string;
  /** A short stamp above the corner, such as "Cannot be undone". */
  stamp?: string;
};

/** Confirms an action. No close icon and no outside click: only Cancel or the action. */
export function AlertDialogContent({
  className,
  dir,
  stamp,
  portalContainer,
  overlayClassName,
  forceMount,
  children,
  ...props
}: AlertDialogContentProps) {
  const direction = useDirection(dir === "rtl" || dir === "ltr" ? dir : undefined);
  return (
    <Primitive.Portal container={portalContainer} forceMount={forceMount}>
      <Primitive.Overlay className={cn("kh-dialog-overlay", overlayClassName)} />
      <Primitive.Content
        data-slot="alert-dialog-content"
        data-presentation="dialog"
        dir={direction}
        className={cn(
          "kh-dialog kh-dialog-md kh-alert-dialog rounded-paper shadow-dialog bg-card text-card-foreground text-dialog",
          className,
        )}
        {...props}
      >
        {stamp && (
          <span className="kh-alert-dialog-stamp" aria-hidden="true">
            {stamp}
          </span>
        )}
        {children}
      </Primitive.Content>
    </Primitive.Portal>
  );
}

export function AlertDialogTitle({
  className,
  ...props
}: ComponentProps<typeof Primitive.Title>) {
  return (
    <Primitive.Title
      className={cn("m-0 font-hand text-2xl font-bold leading-tight rtl:leading-ar", className)}
      {...props}
    />
  );
}

export function AlertDialogDescription({
  className,
  ...props
}: ComponentProps<typeof Primitive.Description>) {
  return (
    <Primitive.Description
      className={cn("my-3 text-muted-foreground", className)}
      {...props}
    />
  );
}

export function AlertDialogFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("mt-4 flex flex-wrap items-center justify-end gap-3", className)}
      {...props}
    />
  );
}

export function AlertDialogAction({
  className,
  destructive = true,
  ...props
}: ComponentProps<typeof Primitive.Action> & { destructive?: boolean }) {
  return (
    <Primitive.Action
      className={cn(
        buttonVariants({ variant: destructive ? "destructive" : "primary", size: "sm" }),
        className,
      )}
      {...props}
    />
  );
}

export function AlertDialogCancel({
  className,
  ...props
}: ComponentProps<typeof Primitive.Cancel>) {
  return (
    <Primitive.Cancel
      className={cn(buttonVariants({ variant: "secondary", size: "sm" }), className)}
      {...props}
    />
  );
}

export const AlertDialogTrigger = Primitive.Trigger;

export const AlertDialog = Object.assign(
  function AlertDialog(props: ComponentProps<typeof Primitive.Root>) {
    return <Primitive.Root {...props} />;
  },
  {
    Root: Primitive.Root,
    Trigger: AlertDialogTrigger,
    Content: AlertDialogContent,
    Title: AlertDialogTitle,
    Description: AlertDialogDescription,
    Footer: AlertDialogFooter,
    Action: AlertDialogAction,
    Cancel: AlertDialogCancel,
  },
);
