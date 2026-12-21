"use client";
import { Separator } from "../packages/ui/src/components/separator";

export default function SeparatorExample() {
  return (
    <div className="grid gap-4">
      <p>Field notes</p>
      <Separator size="sm" />
      <div className="flex gap-3">
        <span>March</span>
        <Separator orientation="vertical" variant="solid" decorative={false} />
        <span>April</span>
      </div>
      <Separator decorative={false} size="lg" />
      <p>Collected sketches</p>
    </div>
  );
}
