"use client";
import { Dialog as Primitive } from "radix-ui";
import { X } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "../lib/utils";
import { useLocale } from "../lib/locale";
import { useDirection } from "../providers";
import { Icon } from "./icon";
import { DialogDescription, DialogTitle } from "./dialog";

export type SheetContentProps = ComponentProps<typeof Primitive.Content> & {
  /** The edge it opens from. start and end follow the reading direction. */
  side?: "start" | "end" | "top" | "bottom";
  portalContainer?: ComponentProps<typeof Primitive.Portal>["container"];
  overlayClassName?: string;
  /** Hides the built-in close button, for sheets that close another way. */
  hideClose?: boolean;
};

export function SheetContent({
  side = "end",
  className,
  dir,
  portalContainer,
  overlayClassName,
  forceMount,
  hideClose,
  children,
  ...props
}: SheetContentProps) {
  const direction = useDirection(dir === "rtl" || dir === "ltr" ? dir : undefined);
  const { messages } = useLocale();
  return (
    <Primitive.Portal container={portalContainer} forceMount={forceMount}>
      <Primitive.Overlay className={cn("kh-dialog-overlay", overlayClassName)} />
      <Primitive.Content
        data-slot="sheet-content"
        data-side={side}
        dir={direction}
        className={cn(
          "kh-sheet flex flex-col gap-3 bg-card p-5 text-card-foreground font-text text-dialog",
          className,
        )}
        {...props}
      >
        <span className="kh-sheet-tab" aria-hidden="true" />
        {children}
        {!hideClose && (
          <Primitive.Close
            aria-label={messages.close}
            className="kh-sheet-close absolute top-3 end-3 inline-grid size-touch-target cursor-pointer place-items-center rounded-mini bg-secondary text-secondary-foreground shadow-small"
          >
            <Icon icon={X} />
          </Primitive.Close>
        )}
      </Primitive.Content>
    </Primitive.Portal>
  );
}

export function SheetHeader({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("flex flex-col gap-1 pe-12", className)} {...props} />;
}

export function SheetFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "kh-sheet-footer mt-auto flex flex-wrap items-center justify-end gap-3 pt-3",
        className,
      )}
      {...props}
    />
  );
}

export const SheetTrigger = Primitive.Trigger;
export const SheetClose = Primitive.Close;
export const SheetTitle = DialogTitle;
export const SheetDescription = DialogDescription;

export const Sheet = Object.assign(
  function Sheet(props: ComponentProps<typeof Primitive.Root>) {
    return <Primitive.Root {...props} />;
  },
  {
    Root: Primitive.Root,
    Trigger: SheetTrigger,
    Content: SheetContent,
    Header: SheetHeader,
    Footer: SheetFooter,
    Title: SheetTitle,
    Description: SheetDescription,
    Close: SheetClose,
  },
);
