"use client";

import { cva, type VariantProps } from "class-variance-authority";
import { Toast as Primitive } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "../lib/utils";
import { useLocale } from "../lib/locale";

const toast = cva(
  "kh-toast grid shrink-0 gap-2 rounded-mini text-start font-text shadow-small",
  {
    variants: {
      variant: {
        default: "bg-card text-card-foreground",
        info: "bg-info text-info-foreground",
        success: "bg-success text-success-foreground",
        warning: "bg-warning text-warning-foreground",
        error: "bg-error text-error-foreground",
      },
      size: {
        sm: "p-3 text-sm",
        md: "kh-toast-medium p-4",
        lg: "p-6 text-base",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
);

export type ToastProviderProps = ComponentProps<typeof Primitive.Provider>;

export function ToastProvider({
  swipeDirection = "down",
  ...props
}: ToastProviderProps) {
  return (
    <Primitive.Provider
      label={useLocale().messages.notification}
      swipeDirection={swipeDirection}
      {...props}
    />
  );
}

export type ToastProps = ComponentProps<typeof Primitive.Root> &
  VariantProps<typeof toast> & {
    loading?: boolean;
  };

export function ToastRoot({
  variant,
  size,
  type,
  loading,
  duration,
  className,
  ...props
}: ToastProps) {
  return (
    <Primitive.Root
      aria-busy={loading || undefined}
      {...props}
      type={type ?? (variant === "error" ? "foreground" : "background")}
      duration={loading ? Infinity : duration}
      className={cn(toast({ variant, size }), className)}
    />
  );
}

export type ToastViewportProps = ComponentProps<typeof Primitive.Viewport>;

export function ToastViewport({ className, ...props }: ToastViewportProps) {
  return (
    <Primitive.Viewport
      label={useLocale().messages.notifications}
      {...props}
      className={cn(
        "kh-toast-viewport fixed flex flex-col gap-3 overflow-y-auto p-4",
        className,
      )}
    />
  );
}

export type ToastTitleProps = ComponentProps<typeof Primitive.Title>;

export function ToastTitle({ className, ...props }: ToastTitleProps) {
  return <Primitive.Title {...props} className={cn("font-bold", className)} />;
}

export const ToastDescription = Primitive.Description;
export type ToastDescriptionProps = ComponentProps<
  typeof Primitive.Description
>;

const control =
  "kh-toast-control inline-grid place-items-center rounded-sm px-2 font-semibold underline hover:decoration-wavy active:bg-accent active:text-accent-foreground disabled:cursor-not-allowed disabled:line-through";

export type ToastCloseProps = ComponentProps<typeof Primitive.Close>;
export function ToastClose({ className, children, ...props }: ToastCloseProps) {
  const { messages } = useLocale();
  return (
    <Primitive.Close {...props} className={cn(control, className)}>
      {children ?? messages.close}
    </Primitive.Close>
  );
}

export type ToastActionProps = ComponentProps<typeof Primitive.Action>;
export function ToastAction({ className, ...props }: ToastActionProps) {
  return <Primitive.Action {...props} className={cn(control, className)} />;
}

export const Toast = Object.assign(ToastRoot, {
  Provider: ToastProvider,
  Root: ToastRoot,
  Viewport: ToastViewport,
  Title: ToastTitle,
  Description: ToastDescription,
  Close: ToastClose,
  Action: ToastAction,
});
