import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithRef, ReactElement, Ref } from "react";
import { Slot } from "radix-ui";
import { cn } from "../lib/utils";

const action = cva(
  "kh-icon-button relative inline-grid shrink-0 place-items-center rounded-circle border-border font-text hover:bg-primary hover:text-primary-foreground active:shadow-pressed data-disabled:cursor-not-allowed data-disabled:bg-muted data-disabled:text-muted-foreground data-disabled:shadow-none",
  {
    variants: {
      variant: {
        paper: "bg-card text-card-foreground shadow-small",
        marker: "bg-primary text-primary-foreground shadow-paper",
      },
      size: { sm: "size-touch-target", md: "kh-icon-button-md", lg: "size-14" },
    },
    defaultVariants: { size: "md", variant: "paper" },
  },
);
export type IconButtonProps = Omit<
  ComponentPropsWithRef<"button">,
  "ref" | "aria-label"
> &
  VariantProps<typeof action> & {
    "aria-label": string;
    loading?: boolean;
  } & (
    | { asChild: true; ref?: Ref<HTMLElement>; children: ReactElement }
    | { asChild?: false; ref?: Ref<HTMLButtonElement> }
  );

export function IconButton({
  asChild,
  variant,
  size,
  className,
  loading,
  disabled,
  type,
  ref,
  ...props
}: IconButtonProps) {
  const blocked = disabled || loading;
  const attrs = {
    ...props,
    className: cn(action({ variant, size }), className),
    "aria-busy": loading || undefined,
    "data-state": loading ? "loading" : disabled ? "disabled" : "idle",
    "data-disabled": blocked ? "" : undefined,
    "data-slot": "icon-button",
  };
  if (asChild)
    return (
      <Slot.Root
        {...attrs}
        ref={ref}
        inert={blocked || undefined}
        aria-disabled={blocked || undefined}
      />
    );
  return (
    <button {...attrs} ref={ref} type={type ?? "button"} disabled={blocked} />
  );
}
