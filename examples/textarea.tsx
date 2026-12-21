"use client";
import { useState } from "react";
import { Textarea } from "../packages/ui/src/components/textarea";
import { Label } from "../packages/ui/src/components/label";

export default function TextareaExample() {
  const [value, setValue] = useState("");
  const tooLong = value.length > 120;
  return (
    <div className="grid gap-4">
      <div className="grid gap-2">
        <Label htmlFor="ta-note">Margin note</Label>
        <Textarea
          id="ta-note"
          rows={4}
          value={value}
          onValueChange={setValue}
          invalid={tooLong}
          aria-describedby="ta-count"
          placeholder="Scribble an idea…"
        />
        <p id="ta-count" className="text-sm text-muted-foreground">
          {value.length} / 120
        </p>
      </div>
      <Textarea aria-label="Read-only" variant="compact" size="sm" readOnly defaultValue="Signed off by Ahmad" />
      <Textarea aria-label="Saving" loading defaultValue="Saving draft…" />
      <Textarea aria-label="Locked" size="lg" disabled defaultValue="This page is locked" />
    </div>
  );
}
