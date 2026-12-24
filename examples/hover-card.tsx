"use client";
import { HoverCard } from "../packages/ui/src/components/hover-card";
import { Avatar } from "../packages/ui/src/components/avatar";
import { Badge } from "../packages/ui/src/components/badge";

export default function HoverCardExample() {
  return (
    <HoverCard>
      <HoverCard.Trigger href="https://github.com/ahmed-al-hatem" className="underline">
        @ahmed-al-hatem
      </HoverCard.Trigger>
      <HoverCard.Content className="grid gap-3">
        <div className="flex items-center gap-3">
          <Avatar variant="info">
            <Avatar.Fallback aria-hidden="true">AH</Avatar.Fallback>
          </Avatar>
          <div>
            <p className="m-0 font-bold">Ahmad Al-Hatem</p>
            <p className="m-0 text-sm text-muted-foreground">Builds Kharbasha</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge>41 components</Badge>
        </div>
      </HoverCard.Content>
    </HoverCard>
  );
}
