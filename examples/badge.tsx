"use client";
import { Badge } from "../packages/ui/src/components/badge";

export default function BadgeExample() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge>New</Badge>
      <Badge variant="outline" size="sm">
        Draft
      </Badge>
      <Badge variant="success" size="lg">
        Published
      </Badge>
      <Badge variant="warning">Review</Badge>
      <Badge variant="info">Shared</Badge>
      <Badge variant="error">Offline</Badge>
      <Badge variant="destructive">Expired</Badge>
    </div>
  );
}
