"use client";
import { ToggleGroup } from "../packages/ui/src/components/toggle-group";
export default function ToggleGroupExample() {
  return (
    <div className="flex flex-wrap gap-3 items-center">
      <ToggleGroup
        type="single"
        aria-label="View"
        size="sm"
        defaultValue="list"
      >
        <ToggleGroup.Item value="list">List</ToggleGroup.Item>
        <ToggleGroup.Item value="grid">Grid</ToggleGroup.Item>
      </ToggleGroup>
      <ToggleGroup
        type="multiple"
        aria-label="Tags"
        variant="muted"
        defaultValue={["draft"]}
      >
        <ToggleGroup.Item value="draft">Draft</ToggleGroup.Item>
        <ToggleGroup.Item value="shared">Shared</ToggleGroup.Item>
      </ToggleGroup>
      <ToggleGroup
        type="single"
        aria-label="Archived folders"
        size="lg"
        disabled
      >
        <ToggleGroup.Item value="old">Archive</ToggleGroup.Item>
      </ToggleGroup>
    </div>
  );
}
