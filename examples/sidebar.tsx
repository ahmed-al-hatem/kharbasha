"use client";
import { Sidebar } from "../packages/ui/src/components/sidebar";
export default function Example() {
  return (
    <div className="grid gap-4">
      <Sidebar>
        <Sidebar.Trigger>Contents</Sidebar.Trigger>
        <Sidebar.Content>
          <a href="/">Home</a>
        </Sidebar.Content>
      </Sidebar>
      <Sidebar variant="note" defaultOpen={false} size="sm">
        <Sidebar.Trigger>Bookmarks</Sidebar.Trigger>
        <Sidebar.Content>Saved notes</Sidebar.Content>
      </Sidebar>
      <Sidebar size="lg" disabled>
        <Sidebar.Trigger>Archive</Sidebar.Trigger>
        <Sidebar.Content>June</Sidebar.Content>
      </Sidebar>
    </div>
  );
}
