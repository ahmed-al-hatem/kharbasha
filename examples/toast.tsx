"use client";
import { useState } from "react";
import { Toast } from "../packages/ui/src/components/toast";
import { Button } from "../packages/ui/src/components/button";

const notices = [
  ["default", "sm", "Syncing…"],
  ["info", "md", "New comment"],
  ["success", "lg", "Draft saved"],
  ["warning", "md", "Space is low"],
  ["error", "md", "Upload failed"],
] as const;

export default function ToastExample() {
  const [notice, setNotice] = useState<(typeof notices)[number]>();
  return (
    <Toast.Provider>
      <div className="flex flex-wrap gap-3">
        {notices.map((item) => (
          <Button
            key={item[0]}
            variant="secondary"
            onClick={() => setNotice(item)}
          >
            {item[0]}
          </Button>
        ))}
      </div>
      {notice && (
        <Toast
          key={notice[0]}
          open
          onOpenChange={(open) => {
            if (!open) setNotice(undefined);
          }}
          variant={notice[0]}
          size={notice[1]}
          loading={notice[0] === "default"}
        >
          <Toast.Title>{notice[2]}</Toast.Title>
          <Toast.Close />
        </Toast>
      )}
      <Toast.Viewport />
    </Toast.Provider>
  );
}
