"use client";
import { Trash2 } from "lucide-react";
import { AlertDialog } from "../packages/ui/src/components/alert-dialog";
import { Button } from "../packages/ui/src/components/button";
import { Icon } from "../packages/ui/src/components/icon";

export default function AlertDialogExample() {
  return (
    <AlertDialog>
      <AlertDialog.Trigger asChild>
        <Button variant="destructive" size="sm">
          <Icon icon={Trash2} />
          Delete page
        </Button>
      </AlertDialog.Trigger>
      <AlertDialog.Content stamp="Cannot be undone">
        <AlertDialog.Title>Delete “Landing page”?</AlertDialog.Title>
        <AlertDialog.Description>
          The page and its 14 comments go away for everyone.
        </AlertDialog.Description>
        <AlertDialog.Footer>
          <AlertDialog.Cancel>Cancel</AlertDialog.Cancel>
          <AlertDialog.Action>Delete page</AlertDialog.Action>
        </AlertDialog.Footer>
      </AlertDialog.Content>
    </AlertDialog>
  );
}
