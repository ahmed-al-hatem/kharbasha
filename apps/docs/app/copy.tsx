"use client";
import { useState } from "react";
import { IconButton, Icon } from "@kharbasha/ui";
import { Copy, Check } from "lucide-react";
export function CopyCode({ value }: { value: string }) {
  const [message, set] = useState("");
  return (
    <span className="copy">
      <IconButton
        size="sm"
        aria-label="Copy code"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(value);
            set("Copied");
          } catch {
            set("Select and copy manually");
          }
          setTimeout(() => set(""), 2200);
        }}
      >
        <Icon icon={message === "Copied" ? Check : Copy} />
      </IconButton>
      <span role="status">{message}</span>
    </span>
  );
}
export function Snippet({ value }: { value: string }) {
  return (
    <div className="snippet" dir="ltr">
      <pre tabIndex={0}>
        <code>{value}</code>
      </pre>
      <CopyCode value={value} />
    </div>
  );
}
