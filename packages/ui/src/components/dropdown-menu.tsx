"use client";
import { DropdownMenu as Primitive } from "radix-ui";
import { Check, ChevronRight, Dot } from "lucide-react";
import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";
import { useDirection } from "../providers";
import { Icon } from "./icon";

const panel = cva(
  "kh-dropdown-panel rounded-mini p-2 shadow-paper font-text",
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

export type DropdownMenuProps = ComponentProps<typeof Primitive.Root>;
export function DropdownMenuRoot({ dir, ...props }: DropdownMenuProps) {
  const direction = useDirection(dir);
  return <Primitive.Root dir={direction} {...props} />;
}

export const DropdownMenuTrigger = Primitive.Trigger;

export type DropdownMenuContentProps = ComponentProps<
  typeof Primitive.Content
> &
  VariantProps<typeof panel> &
  PortalProps;

export function DropdownMenuContent({
  className,
  variant,
  size,
  sideOffset = 6,
  align = "start",
  portalContainer,
  forceMount,
  ...props
}: DropdownMenuContentProps) {
  return (
    <Primitive.Portal container={portalContainer} forceMount={forceMount}>
      <Primitive.Content
        data-slot="dropdown-menu-content"
        sideOffset={sideOffset}
        align={align}
        forceMount={forceMount}
        className={cn(panel({ variant, size }), className)}
        {...props}
      />
    </Primitive.Portal>
  );
}

export type DropdownMenuItemProps = ComponentProps<typeof Primitive.Item> & {
  destructive?: boolean;
};

export function DropdownMenuItem({
  className,
  destructive,
  ...props
}: DropdownMenuItemProps) {
  return (
    <Primitive.Item
      data-slot="dropdown-menu-item"
      data-variant={destructive ? "destructive" : undefined}
      className={cn(action, className)}
      {...props}
    />
  );
}

export function DropdownMenuCheckboxItem({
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

export const DropdownMenuRadioGroup = Primitive.RadioGroup;

export function DropdownMenuRadioItem({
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

export function DropdownMenuLabel({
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

export function DropdownMenuSeparator({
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

export function DropdownMenuShortcut({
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

export const DropdownMenuGroup = Primitive.Group;
export const DropdownMenuSub = Primitive.Sub;

export function DropdownMenuSubTrigger({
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

export function DropdownMenuSubContent({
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

export const DropdownMenu = Object.assign(DropdownMenuRoot, {
  Root: DropdownMenuRoot,
  Trigger: DropdownMenuTrigger,
  Content: DropdownMenuContent,
  Item: DropdownMenuItem,
  CheckboxItem: DropdownMenuCheckboxItem,
  RadioGroup: DropdownMenuRadioGroup,
  RadioItem: DropdownMenuRadioItem,
  Label: DropdownMenuLabel,
  Separator: DropdownMenuSeparator,
  Shortcut: DropdownMenuShortcut,
  Group: DropdownMenuGroup,
  Sub: DropdownMenuSub,
  SubTrigger: DropdownMenuSubTrigger,
  SubContent: DropdownMenuSubContent,
});
