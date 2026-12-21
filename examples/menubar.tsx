"use client";
import { Menubar } from "../packages/ui/src/components/menubar";
import { useState } from "react";
export default function MenubarExample() {
  const [status, update] = useState("Choose a command");
  return (
    <div className="grid gap-4">
      {(["sm", "md", "lg"] as const).map((size) => (
        <Menubar
          aria-label={`Sketchbook ${size}`}
          key={size}
          size={size}
          variant={size === "md" ? "note" : "paper"}
        >
          <Menubar.Menu>
            <Menubar.Trigger>File</Menubar.Trigger>
            <Menubar.Content>
              <Menubar.Item onSelect={() => update("Blank sketch")}>
                New sketch
              </Menubar.Item>
              <Menubar.Item disabled>Save</Menubar.Item>
              <Menubar.Sub>
                <Menubar.SubTrigger>Export</Menubar.SubTrigger>
                <Menubar.SubContent>
                  <Menubar.Item onSelect={() => update("Selected SVG")}>
                    SVG
                  </Menubar.Item>
                  <Menubar.Item onSelect={() => update("Selected PNG")}>
                    PNG
                  </Menubar.Item>
                </Menubar.SubContent>
              </Menubar.Sub>
            </Menubar.Content>
          </Menubar.Menu>
          <Menubar.Menu>
            <Menubar.Trigger>Edit</Menubar.Trigger>
            <Menubar.Content>
              <Menubar.Item onSelect={() => update("Cleared")}>
                Clear
              </Menubar.Item>
            </Menubar.Content>
          </Menubar.Menu>
        </Menubar>
      ))}
      <output>{status}</output>
    </div>
  );
}
