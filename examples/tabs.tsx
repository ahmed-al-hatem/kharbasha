"use client";
import { Tabs } from "../packages/ui/src/components/tabs";

export default function TabsExample() {
  return (
    <div className="grid gap-5">
      {(["sm", "md", "lg"] as const).map((size) => (
        <Tabs
          key={size}
          size={size}
          variant={size === "md" ? "paper" : "note"}
          defaultValue="notes"
        >
          <Tabs.List aria-label={"Notebook " + size}>
            <Tabs.Trigger value="notes">Notes</Tabs.Trigger>
            <Tabs.Trigger value="files">Files</Tabs.Trigger>
            <Tabs.Trigger value="archive" disabled>
              Archive
            </Tabs.Trigger>
          </Tabs.List>
          <Tabs.Content value="notes">Ideas for the next sketch.</Tabs.Content>
          <Tabs.Content value="files">courtyard.svg</Tabs.Content>
        </Tabs>
      ))}
    </div>
  );
}
