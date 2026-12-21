"use client";
import { Tooltip } from "../packages/ui/src/components/tooltip";
import { Button } from "../packages/ui/src/components/button";

export default function TooltipExample() {
  return (
    <Tooltip.Provider>
      <div className="flex flex-wrap gap-4">
        {(["sm", "md", "lg"] as const).map((size) => (
          <Tooltip key={size}>
            <Tooltip.Trigger asChild>
              <Button variant="secondary" size={size}>
                Focus {size}
              </Button>
            </Tooltip.Trigger>
            <Tooltip.Content
              size={size}
              variant={size === "md" ? "paper" : "note"}
            >
              Press Escape to dismiss.
            </Tooltip.Content>
          </Tooltip>
        ))}
      </div>
    </Tooltip.Provider>
  );
}
