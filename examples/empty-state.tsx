"use client";
import { Inbox, Plus, SearchX } from "lucide-react";
import { EmptyState } from "../packages/ui/src/components/empty-state";
import { Button } from "../packages/ui/src/components/button";
import { Icon } from "../packages/ui/src/components/icon";

export default function EmptyStateExample() {
  return (
    <div className="grid gap-6">
      <EmptyState>
        <EmptyState.Icon>
          <Icon icon={Inbox} />
        </EmptyState.Icon>
        <EmptyState.Title>No projects yet</EmptyState.Title>
        <EmptyState.Description>
          Start one from a template or a blank page.
        </EmptyState.Description>
        <EmptyState.Actions>
          <Button>
            <Icon icon={Plus} />
            New project
          </Button>
          <Button variant="secondary">Browse templates</Button>
        </EmptyState.Actions>
      </EmptyState>
      <EmptyState variant="inline" dir="rtl" lang="ar">
        <EmptyState.Icon>
          <Icon icon={SearchX} />
        </EmptyState.Icon>
        <div>
          <EmptyState.Title asChild>
            <p className="text-xl">ما في نتائج</p>
          </EmptyState.Title>
          <EmptyState.Description>تأكد من الكتابة أو امسح الفلاتر.</EmptyState.Description>
        </div>
      </EmptyState>
    </div>
  );
}
