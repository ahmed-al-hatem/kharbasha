"use client";
import { Select as Primitive } from "radix-ui";
import { Check, ChevronDown, ChevronUp } from "lucide-react";
import { createContext, useContext, type ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";
import { useDirection } from "../providers";
import { Icon } from "./icon";

export const selectTriggerVariants = cva(
  "kh-select-trigger inline-flex w-full min-w-0 min-h-touch-target items-center justify-between gap-2 cursor-pointer border-border bg-input font-text text-input-foreground text-start leading-body disabled:cursor-not-allowed data-placeholder:text-muted-foreground",
  {
    variants: {
      variant: {
        paper: "rounded-paper shadow-small",
        compact: "rounded-mini",
      },
      size: {
        sm: "py-optical-6 ps-3 pe-2 text-base",
        md: "py-2 ps-4 pe-3 text-base",
        lg: "py-optical-10 ps-5 pe-4 text-lg",
      },
    },
    defaultVariants: { variant: "paper", size: "md" },
  },
);

export type SelectProps = ComponentProps<typeof Primitive.Root> & {
  invalid?: boolean;
  loading?: boolean;
};

type SelectState = { invalid?: boolean; loading?: boolean };
const StateContext = createContext<SelectState>({});

export function SelectRoot({
  dir,
  disabled,
  loading,
  invalid,
  ...props
}: SelectProps) {
  const direction = useDirection(dir);
  return (
    <StateContext.Provider value={{ invalid, loading }}>
      <Primitive.Root
        dir={direction}
        disabled={disabled || loading}
        {...props}
      />
    </StateContext.Provider>
  );
}

export type SelectTriggerProps = ComponentProps<typeof Primitive.Trigger> &
  VariantProps<typeof selectTriggerVariants> &
  SelectState & { placeholder?: string };

export function SelectTrigger({
  variant,
  size,
  className,
  children,
  placeholder,
  invalid,
  loading,
  "aria-invalid": ariaInvalid,
  ...props
}: SelectTriggerProps) {
  const state = useContext(StateContext);
  invalid ??= state.invalid;
  loading ??= state.loading;
  return (
    <Primitive.Trigger
      data-slot="select-trigger"
      aria-invalid={invalid ?? ariaInvalid}
      aria-busy={loading || undefined}
      className={cn(selectTriggerVariants({ variant, size }), className)}
      {...props}
    >
      {children ?? <Primitive.Value placeholder={placeholder} />}
      <Primitive.Icon asChild>
        <Icon icon={ChevronDown} className="opacity-80" />
      </Primitive.Icon>
    </Primitive.Trigger>
  );
}

export const SelectValue = Primitive.Value;

export type SelectContentProps = ComponentProps<typeof Primitive.Content> & {
  portalContainer?: ComponentProps<typeof Primitive.Portal>["container"];
};

export function SelectContent({
  className,
  children,
  position = "popper",
  sideOffset = 6,
  portalContainer,
  ...props
}: SelectContentProps) {
  return (
    <Primitive.Portal container={portalContainer}>
      <Primitive.Content
        data-slot="select-content"
        position={position}
        sideOffset={position === "popper" ? sideOffset : undefined}
        className={cn(
          "kh-select-content rounded-mini bg-popover text-popover-foreground shadow-paper font-text text-base",
          className,
        )}
        {...props}
      >
        <Primitive.ScrollUpButton className="kh-select-scroll flex justify-center py-1">
          <Icon icon={ChevronUp} />
        </Primitive.ScrollUpButton>
        <Primitive.Viewport className="kh-select-viewport p-2">
          {children}
        </Primitive.Viewport>
        <Primitive.ScrollDownButton className="kh-select-scroll flex justify-center py-1">
          <Icon icon={ChevronDown} />
        </Primitive.ScrollDownButton>
      </Primitive.Content>
    </Primitive.Portal>
  );
}

export function SelectItem({
  className,
  children,
  ...props
}: ComponentProps<typeof Primitive.Item>) {
  return (
    <Primitive.Item
      data-slot="select-item"
      className={cn(
        "kh-select-item relative flex min-h-touch-target cursor-pointer select-none items-center gap-2 rounded-lg py-1 ps-8 pe-3 text-start outline-none data-disabled:cursor-not-allowed data-disabled:line-through",
        className,
      )}
      {...props}
    >
      <span className="kh-select-check absolute inset-y-0 start-2 flex items-center">
        <Primitive.ItemIndicator>
          <Icon icon={Check} />
        </Primitive.ItemIndicator>
      </span>
      <Primitive.ItemText>{children}</Primitive.ItemText>
    </Primitive.Item>
  );
}

export function SelectGroup(props: ComponentProps<typeof Primitive.Group>) {
  return <Primitive.Group data-slot="select-group" {...props} />;
}

export function SelectLabel({
  className,
  ...props
}: ComponentProps<typeof Primitive.Label>) {
  return (
    <Primitive.Label
      className={cn(
        "kh-select-label ps-8 pe-3 py-1 font-hand text-lg text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

export function SelectSeparator({
  className,
  ...props
}: ComponentProps<typeof Primitive.Separator>) {
  return (
    <Primitive.Separator
      className={cn("kh-select-separator my-1", className)}
      {...props}
    />
  );
}

export const Select = Object.assign(SelectRoot, {
  Root: SelectRoot,
  Trigger: SelectTrigger,
  Value: SelectValue,
  Content: SelectContent,
  Item: SelectItem,
  Group: SelectGroup,
  Label: SelectLabel,
  Separator: SelectSeparator,
});
