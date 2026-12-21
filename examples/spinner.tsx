"use client";
import { useState } from "react";
import { Spinner } from "../packages/ui/src/components/spinner";
import { Button } from "../packages/ui/src/components/button";

export default function SpinnerExample() {
  const [saving, setSaving] = useState(false);
  return (
    <div className="grid justify-items-start gap-5">
      <div className="flex flex-wrap items-center gap-5">
        <Spinner size="sm" />
        <Spinner />
        <Spinner size="lg" tone="link" label="Syncing notebook" />
        <Spinner tone="muted" label="Loading comments" />
      </div>
      <Button
        loading={saving}
        loadingText="Saving…"
        onClick={() => {
          setSaving(true);
          setTimeout(() => setSaving(false), 1500);
        }}
      >
        Save page
      </Button>
      <Button variant="secondary" size="sm" loading>
        Upload
      </Button>
    </div>
  );
}
