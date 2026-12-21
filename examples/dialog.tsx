"use client";
import { Dialog } from "../packages/ui/src/components/dialog";
import { Button } from "../packages/ui/src/components/button";

export default function DialogExample() {
  return (
    <div className="flex flex-wrap gap-4">
      {(["sm", "md", "lg"] as const).map((size) => (
        <Dialog key={size}>
          <Dialog.Trigger asChild>
            <Button size={size}>Open {size}</Button>
          </Dialog.Trigger>
          <Dialog.Content
            size={size}
            variant={size === "md" ? "paper" : "note"}
          >
            <Dialog.Title>Notebook details</Dialog.Title>
            <Dialog.Description>
              18 sketches and 3 loose pages. Last edited on Monday.
            </Dialog.Description>
            <Dialog.Close asChild>
              <Button>Done</Button>
            </Dialog.Close>
          </Dialog.Content>
        </Dialog>
      ))}
    </div>
  );
}
