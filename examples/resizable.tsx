"use client";
import { Resizable } from "../packages/ui/src/components/resizable";

export default function ResizableExample() {
  return (
    <Resizable className="h-72 max-w-2xl">
      <Resizable.Panel defaultSize="30%" minSize="20%" collapsible>
        <div className="grid h-full place-items-center p-4 font-hand text-xl">Files</div>
      </Resizable.Panel>
      <Resizable.Handle aria-label="Resize the file list" />
      <Resizable.Panel minSize="30%">
        <Resizable orientation="vertical" className="rounded-none border-0">
          <Resizable.Panel defaultSize="65%">
            <div className="grid h-full place-items-center p-4 font-hand text-xl">Editor</div>
          </Resizable.Panel>
          <Resizable.Handle aria-label="Resize the terminal" />
          <Resizable.Panel>
            <div className="grid h-full place-items-center p-4 font-hand text-xl">Terminal</div>
          </Resizable.Panel>
        </Resizable>
      </Resizable.Panel>
    </Resizable>
  );
}
