import type { ComponentPropsWithRef, ReactElement, Ref } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import { cn } from "../lib/utils";
import { Spinner } from "./spinner";

export const buttonVariants = cva(
  "kh-button inline-flex min-h-touch-target items-center justify-center gap-3 rounded-paper border-border font-text font-bold leading-normal no-underline data-disabled:bg-muted data-disabled:text-muted-foreground data-disabled:shadow-none hover:shadow-hover active:shadow-pressed data-disabled:hover:shadow-none data-disabled:active:shadow-none",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground shadow-paper",
        secondary: "bg-secondary text-secondary-foreground shadow-paper",
        ghost:
          "bg-secondary text-secondary-foreground shadow-small font-semibold",
        destructive: "bg-destructive text-destructive-foreground shadow-paper",
      },
      size: {
        sm: "py-2 ps-3 pe-4 text-base",
        md: "py-optical-10 ps-4 pe-optical-22 text-lg",
        lg: "py-optical-13 ps-5 pe-7 text-xl",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type ButtonOptions = VariantProps<typeof buttonVariants> & {
  loading?: boolean;
  loadingText?: string;
};

export type ButtonProps = Omit<ComponentPropsWithRef<"button">, "ref"> &
  ButtonOptions &
  (
    | { asChild?: false; ref?: Ref<HTMLButtonElement> }
    | { asChild: true; children: ReactElement; ref?: Ref<HTMLElement> }
  );

export function Button({
  variant,
  size = "md",
  className,
  loading = false,
  loadingText,
  disabled,
  children,
  type,
  asChild,
  ref,
  ...props
}: ButtonProps) {
  const blocked = loading || disabled;
  const common = {
    "data-slot": "button",
    "data-size": size,
    "data-disabled": blocked ? "" : undefined,
    "data-state": loading ? "loading" : disabled ? "disabled" : "idle",
    "aria-busy": loading || undefined,
    className: cn(buttonVariants({ variant, size }), className),
  };

  if (asChild) {
    return (
      <Slot.Root
        ref={ref}
        {...common}
        {...props}
        aria-disabled={blocked || undefined}
        inert={blocked || undefined}
      >
        {children}
      </Slot.Root>
    );
  }
  return (
    <button
      ref={ref}
      type={type ?? "button"}
      {...common}
      {...props}
      disabled={blocked}
    >
      <span
        aria-hidden={(loading && !!loadingText) || undefined}
        className={
          loading && loadingText
            ? "invisible inline-flex items-center gap-3"
            : "contents"
        }
      >
        {children}
      </span>
      {loading && (
        <span
          className={
            loadingText
              ? "absolute inline-flex items-center gap-2"
              : "inline-flex items-center"
          }
        >
          <Spinner decorative size="sm" />
          {loadingText}
        </span>
      )}
    </button>
  );
}
