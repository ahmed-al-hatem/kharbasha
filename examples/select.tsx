"use client";
import { useState } from "react";
import { Select } from "../packages/ui/src/components/select";
import { Label } from "../packages/ui/src/components/label";

export default function SelectExample() {
  const [paper, setPaper] = useState("");
  return (
    <div className="grid gap-5">
      <div className="grid gap-2">
        <Label htmlFor="sel-paper" required>Paper</Label>
        <Select value={paper} onValueChange={setPaper} name="paper" required>
          <Select.Trigger
            id="sel-paper"
            placeholder="Choose a paper"
            invalid={paper === "plain"}
            aria-describedby="sel-paper-hint"
          />
          <Select.Content>
            <Select.Group>
              <Select.Label>Ruled</Select.Label>
              <Select.Item value="grid">Squared</Select.Item>
              <Select.Item value="lined">Lined</Select.Item>
              <Select.Item value="dotted">Dotted</Select.Item>
            </Select.Group>
            <Select.Separator />
            <Select.Item value="plain">Plain</Select.Item>
            <Select.Item value="kraft" disabled>Kraft (sold out)</Select.Item>
          </Select.Content>
        </Select>
        <p id="sel-paper-hint" className="text-sm">
          {paper === "plain" ? "Plain paper hides the grid." : "Squared paper keeps the grid."}
        </p>
      </div>
      <div className="grid gap-2" dir="rtl">
        <Label htmlFor="sel-ar">الحجم</Label>
        <Select defaultValue="a5" dir="rtl">
          <Select.Trigger id="sel-ar" variant="compact" size="sm" />
          <Select.Content>
            <Select.Item value="a4">A4 كبير</Select.Item>
            <Select.Item value="a5">A5 متوسط</Select.Item>
            <Select.Item value="a6">A6 صغير</Select.Item>
          </Select.Content>
        </Select>
      </div>
      <Select loading>
        <Select.Trigger aria-label="Loading notebooks" placeholder="Loading…" size="lg" />
      </Select>
      <Select disabled defaultValue="grid">
        <Select.Trigger aria-label="Locked paper" />
        <Select.Content>
          <Select.Item value="grid">Squared</Select.Item>
        </Select.Content>
      </Select>
    </div>
  );
}
