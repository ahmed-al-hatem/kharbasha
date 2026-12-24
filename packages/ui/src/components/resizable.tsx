"use client";
import { GripVertical } from "lucide-react";
import { Group, Panel, Separator, type GroupProps, type PanelProps, type SeparatorProps } from "react-resizable-panels";
import { createContext, useContext } from "react";
import { cn } from "../lib/utils";
import { useDirection } from "../providers";
import { Icon } from "./icon";

const PageDirection = createContext<"ltr" | "rtl">("ltr");

export type ResizablePanelGroupProps = Omit<GroupProps, "dir"> & { dir?: "ltr" | "rtl" };

/**
 * Lays panels side by side or stacked, with handles between them.
 * Side by side panels always run left to right in source order, so dragging and
 * the arrow keys move the handle the way the pointer goes; the panels' content
 * keeps the page direction.
 */
export function ResizablePanelGroup({ className, dir, orientation = "horizontal", ...props }: ResizablePanelGroupProps) {
  const direction = useDirection(dir);
  return (
    <PageDirection.Provider value={direction}>
      <Group
        data-slot="resizable-panel-group"
        orientation={orientation}
        dir={orientation === "horizontal" ? "ltr" : direction}
        className={cn("kh-resizable flex h-full w-full overflow-hidden rounded-paper bg-card", className)}
        {...props}
      />
    </PageDirection.Provider>
  );
}

export type ResizablePanelProps = PanelProps;

export function ResizablePanel({ className, children, ...props }: ResizablePanelProps) {
  const direction = useContext(PageDirection);
  return (
    <Panel data-slot="resizable-panel" className={cn("kh-resizable-panel h-full", className)} {...props}>
      <div dir={direction} className="h-full">
        {children}
      </div>
    </Panel>
  );
}

export type ResizableHandleProps = SeparatorProps & {
  /** Shows a paper grip in the middle of the line. */
  withHandle?: boolean;
};

/** Drag it, or focus it and use the arrow keys. Home and End move it to either limit, and Enter collapses a collapsible panel. */
export function ResizableHandle({ className, withHandle = true, ...props }: ResizableHandleProps) {
  return (
    <Separator
      data-slot="resizable-handle"
      className={cn(
        "kh-resizable-handle group relative flex w-3 shrink-0 items-center justify-center outline-none",
        className,
      )}
      {...props}
    >
      <span aria-hidden className="kh-resizable-line pointer-events-none absolute" />
      {withHandle && (
        <span aria-hidden className="kh-resizable-grip relative z-10 grid h-8 w-4 place-items-center rounded-sm bg-card text-muted-foreground shadow-small">
          <Icon icon={GripVertical} className="size-3" />
        </span>
      )}
    </Separator>
  );
}

export const Resizable = Object.assign(ResizablePanelGroup, {
  Panel: ResizablePanel,
  Handle: ResizableHandle,
});
export { useDefaultLayout as useResizableLayout } from "react-resizable-panels";
