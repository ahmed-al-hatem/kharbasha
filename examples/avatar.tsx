"use client";
import { Avatar } from "../packages/ui/src/components/avatar";

export default function AvatarExample() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Avatar size="sm">
        <Avatar.Fallback aria-label="Amal" role="img">
          AM
        </Avatar.Fallback>
      </Avatar>
      <Avatar variant="accent">
        <Avatar.Fallback aria-label="أحمد" role="img">
          أح
        </Avatar.Fallback>
      </Avatar>
      <Avatar variant="info" size="lg">
        <Avatar.Fallback aria-label="Maya" role="img">
          MY
        </Avatar.Fallback>
      </Avatar>
    </div>
  );
}
