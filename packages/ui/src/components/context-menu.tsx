"use client";
import { ContextMenu as Primitive } from "radix-ui";
import { Check, ChevronRight, Dot } from "lucide-react";
import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";
import { useDirection } from "../providers";
import { Icon } from "./icon";

const panel = cva(
  "kh-dropdown-panel kh-context-panel rounded-mini p-2 shadow-paper font-text",
  {
    variants: {
      variant: {
        paper: "bg-popover text-popover-foreground",
        note: "bg-accent text-accent-foreground",
      },
      size: { sm: "text-sm", md: "text-dialog", lg: "text-lg" },
    },
    defaultVariants: { variant: "paper", size: "md" },
  },
);
const action =
  "kh-dropdown-item relative flex min-h-touch-target cursor-pointer select-none items-center gap-2 rounded-lg py-1 ps-8 pe-3 text-start outline-none data-disabled:cursor-not-allowed data-disabled:line-through";

type PortalProps = {
  portalContainer?: ComponentProps<typeof Primitive.Portal>["container"];
};

export type ContextMenuProps = ComponentProps<typeof Primitive.Root>;
export function ContextMenuRoot({ dir, ...props }: ContextMenuProps) {
  const direction = useDirection(dir);
  return <Primitive.Root dir={direction} {...props} />;
}

export const ContextMenuTrigger = Primitive.Trigger;

export type ContextMenuContentProps = ComponentProps<
  typeof Primitive.Content
> &
  VariantProps<typeof panel> &
  PortalProps;

export function ContextMenuContent({
  className,
  variant,
  size,
  portalContainer,
  forceMount,
  ...props
}: ContextMenuContentProps) {
  return (
    <Primitive.Portal container={portalContainer} forceMount={forceMount}>
      <Primitive.Content
        data-slot="context-menu-content"
        forceMount={forceMount}
        className={cn(panel({ variant, size }), className)}
        {...props}
      />
    </Primitive.Portal>
  );
}

export type ContextMenuItemProps = ComponentProps<typeof Primitive.Item> & {
  destructive?: boolean;
};

export function ContextMenuItem({
  className,
  destructive,
  ...props
}: ContextMenuItemProps) {
  return (
    <Primitive.Item
      data-slot="context-menu-item"
      data-variant={destructive ? "destructive" : undefined}
      className={cn(action, className)}
      {...props}
    />
  );
}

export function ContextMenuCheckboxItem({
  className,
  children,
  ...props
}: ComponentProps<typeof Primitive.CheckboxItem>) {
  return (
    <Primitive.CheckboxItem className={cn(action, className)} {...props}>
      <span className="absolute inset-y-0 start-2 flex items-center">
        <Primitive.ItemIndicator>
          <Icon icon={Check} />
        </Primitive.ItemIndicator>
      </span>
      {children}
    </Primitive.CheckboxItem>
  );
}

export const ContextMenuRadioGroup = Primitive.RadioGroup;

export function ContextMenuRadioItem({
  className,
  children,
  ...props
}: ComponentProps<typeof Primitive.RadioItem>) {
  return (
    <Primitive.RadioItem className={cn(action, className)} {...props}>
      <span className="absolute inset-y-0 start-2 flex items-center">
        <Primitive.ItemIndicator>
          <Icon icon={Dot} size="md" />
        </Primitive.ItemIndicator>
      </span>
      {children}
    </Primitive.RadioItem>
  );
}

export function ContextMenuLabel({
  className,
  ...props
}: ComponentProps<typeof Primitive.Label>) {
  return (
    <Primitive.Label
      className={cn(
        "kh-dropdown-label ps-8 pe-3 py-1 font-hand text-lg text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

export function ContextMenuSeparator({
  className,
  ...props
}: ComponentProps<typeof Primitive.Separator>) {
  return (
    <Primitive.Separator
      className={cn("kh-dropdown-separator my-1", className)}
      {...props}
    />
  );
}

export function ContextMenuShortcut({
  className,
  ...props
}: ComponentProps<"span">) {
  return (
    <span
      dir="ltr"
      className={cn(
        "kh-dropdown-shortcut ms-auto font-mono text-sm text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

export const ContextMenuGroup = Primitive.Group;
export const ContextMenuSub = Primitive.Sub;

export function ContextMenuSubTrigger({
  className,
  children,
  ...props
}: ComponentProps<typeof Primitive.SubTrigger>) {
  return (
    <Primitive.SubTrigger
      className={cn(action, "justify-between", className)}
      {...props}
    >
      {children}
      <Icon icon={ChevronRight} directional />
    </Primitive.SubTrigger>
  );
}

export function ContextMenuSubContent({
  className,
  variant,
  size,
  portalContainer,
  forceMount,
  ...props
}: ComponentProps<typeof Primitive.SubContent> &
  VariantProps<typeof panel> &
  PortalProps) {
  return (
    <Primitive.Portal container={portalContainer} forceMount={forceMount}>
      <Primitive.SubContent
        forceMount={forceMount}
        className={cn(panel({ variant, size }), className)}
        {...props}
      />
    </Primitive.Portal>
  );
}

export const ContextMenu = Object.assign(ContextMenuRoot, {
  Root: ContextMenuRoot,
  Trigger: ContextMenuTrigger,
  Content: ContextMenuContent,
  Item: ContextMenuItem,
  CheckboxItem: ContextMenuCheckboxItem,
  RadioGroup: ContextMenuRadioGroup,
  RadioItem: ContextMenuRadioItem,
  Label: ContextMenuLabel,
  Separator: ContextMenuSeparator,
  Shortcut: ContextMenuShortcut,
  Group: ContextMenuGroup,
  Sub: ContextMenuSub,
  SubTrigger: ContextMenuSubTrigger,
  SubContent: ContextMenuSubContent,
});
