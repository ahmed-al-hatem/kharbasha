"use client";
import { Bold, Italic, Pin } from "lucide-react";
import { Toggle } from "../packages/ui/src/components/toggle";
import { Icon } from "../packages/ui/src/components/icon";

export default function ToggleExample() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Toggle aria-label="Bold">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle aria-label="Italic" defaultPressed>
        <Icon icon={Italic} />
      </Toggle>
      <Toggle defaultPressed>
        <Icon icon={Pin} />
        Pinned
      </Toggle>
      <Toggle variant="outline">
        <Icon icon={Pin} />
        Pin
      </Toggle>
      <Toggle disabled>Locked</Toggle>
    </div>
  );
}
