"use client";
import { useState, useId } from "react";
import { Button } from "../packages/ui/src/components/button";

export default function ButtonExample() {
  const id = useId();
  const [saved, setSaved] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Button size="lg" aria-pressed={saved} onClick={() => setSaved(!saved)}>
        {saved ? "Saved ✓" : "Save draft"}
      </Button>
      <Button variant="secondary" onClick={() => setSaved(false)}>
        Reset
      </Button>
      <Button size="sm" variant="ghost" asChild>
        <a href={"#" + id}>Details</a>
      </Button>
      <Button
        variant="destructive"
        disabled={!saved}
        onClick={() => setSaved(false)}
      >
        Remove
      </Button>
      <Button loading loadingText="Saving…">
        Save draft
      </Button>
      <p id={id} role="status" className="w-full text-sm">
        {saved
          ? "Draft stored in this preview."
          : "Your changes stay in this preview."}
      </p>
    </div>
  );
}
