"use client";
import { ToggleGroup as Primitive } from "radix-ui";
import { useRef, useState, useEffect, type ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";
const segmented = cva(
  "kh-segmented inline-flex max-w-full flex-wrap gap-1 p-1 rounded-mini font-text text-foreground",
  {
    variants: {
      variant: { paper: "bg-card shadow-small", muted: "bg-muted" },
      size: { sm: "text-sm", md: "text-base", lg: "text-lg" },
    },
    defaultVariants: { variant: "paper", size: "md" },
  },
);
export type ToggleGroupProps = ComponentProps<typeof Primitive.Root> &
  VariantProps<typeof segmented> & { name?: string; form?: string };
export function ToggleGroupRoot({
  name,
  form,
  variant,
  size,
  className,
  orientation = "horizontal",
  ...props
}: ToggleGroupProps) {
  const [choice, setChoice] = useState(
    () => props.defaultValue ?? (props.type === "single" ? "" : []),
  );
  const selected = props.value ?? choice;
  const anchor = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const owner = anchor.current?.form;
    if (!owner) return;
    const reset = (event: Event) =>
      queueMicrotask(() => {
        if (!event.defaultPrevented)
          setChoice(props.defaultValue ?? (props.type === "single" ? "" : []));
      });
    owner.addEventListener("reset", reset);
    return () => owner.removeEventListener("reset", reset);
  }, [props.defaultValue, props.type, form]);
  const root = {
    className: cn(
      segmented({ variant, size }),
      orientation === "vertical" && "flex-col",
      className,
    ),
    orientation,
    "data-slot": "toggle-group",
    "data-orientation": orientation,
    "data-disabled": props.disabled ? "" : undefined,
  };
  return (
    <>
      {props.type === "single" ? (
        <Primitive.Root
          {...props}
          {...root}
          role="radiogroup"
          defaultValue={undefined}
          value={selected as string}
          onValueChange={(v: string) => {
            if (props.value === undefined) setChoice(v);
            props.onValueChange?.(v);
          }}
        />
      ) : (
        <Primitive.Root
          {...props}
          {...root}
          defaultValue={undefined}
          value={selected as string[]}
          onValueChange={(v: string[]) => {
            if (props.value === undefined) setChoice(v);
            props.onValueChange?.(v);
          }}
        />
      )}
      <input type="hidden" ref={anchor} form={form} />
      {name &&
        (Array.isArray(selected) ? selected : [selected]).map((v) => (
          <input
            type="hidden"
            key={v}
            name={name}
            form={form}
            value={v}
            disabled={props.disabled}
          />
        ))}
    </>
  );
}
export type ToggleGroupItemProps = ComponentProps<typeof Primitive.Item>;
export function ToggleGroupItem({ className, ...props }: ToggleGroupItemProps) {
  return (
    <Primitive.Item
      className={cn(
        "min-h-touch-target min-w-touch-target cursor-pointer px-3 py-1 rounded-mini hover:underline active:shadow-pressed disabled:cursor-not-allowed disabled:line-through",
        className,
      )}
      {...props}
    />
  );
}
export const ToggleGroup = Object.assign(ToggleGroupRoot, {
  Root: ToggleGroupRoot,
  Item: ToggleGroupItem,
});
