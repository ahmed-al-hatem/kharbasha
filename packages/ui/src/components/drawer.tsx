"use client";
import { Dialog, DialogContent, type DialogContentProps } from "./dialog";

export type DrawerContentProps = Omit<DialogContentProps, "presentation">;
export type { DialogProps as DrawerProps } from "./dialog";

export function DrawerContent(props: DrawerContentProps) {
  return <DialogContent {...props} presentation="drawer" />;
}
export const Drawer: typeof Dialog.Root &
  Omit<typeof Dialog, "Content"> & { Content: typeof DrawerContent } =
  Object.assign(
    function Drawer(props: import("./dialog").DialogProps) {
      return <Dialog.Root {...props} />;
    },
    { ...Dialog, Content: DrawerContent },
  );
