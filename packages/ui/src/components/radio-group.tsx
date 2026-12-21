"use client";
import { RadioGroup as Primitive } from "radix-ui";
import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";
import { useDirection } from "../providers";

export const radioVariants = cva(
  "kh-radio inline-grid shrink-0 place-items-center cursor-pointer rounded-circle border-border bg-input shadow-pressed disabled:cursor-not-allowed",
  {
    variants: {
      size: { sm: "size-4", md: "size-5", lg: "size-6" },
    },
    defaultVariants: { size: "md" },
  },
);

export type RadioGroupProps = ComponentProps<typeof Primitive.Root> & {
  invalid?: boolean;
};

export function RadioGroupRoot({
  className,
  orientation = "vertical",
  dir,
  invalid,
  "aria-invalid": ariaInvalid,
  ...props
}: RadioGroupProps) {
  const direction = useDirection(dir);
  return (
    <Primitive.Root
      data-slot="radio-group"
      dir={direction}
      orientation={orientation}
      aria-invalid={invalid ?? ariaInvalid}
      className={cn(
        "kh-radio-group flex gap-3 font-text text-foreground",
        orientation === "vertical" ? "flex-col" : "flex-row flex-wrap",
        className,
      )}
      {...props}
    />
  );
}

export type RadioGroupItemProps = ComponentProps<typeof Primitive.Item> &
  VariantProps<typeof radioVariants>;

export function RadioGroupItem({
  size,
  className,
  ...props
}: RadioGroupItemProps) {
  return (
    <Primitive.Item
      data-slot="radio-group-item"
      data-size={size ?? "md"}
      className={cn(radioVariants({ size }), className)}
      {...props}
    >
      <Primitive.Indicator className="kh-radio-dot block rounded-circle" />
    </Primitive.Item>
  );
}

export const RadioGroup = Object.assign(RadioGroupRoot, {
  Root: RadioGroupRoot,
  Item: RadioGroupItem,
});
