"use client";
import { useState } from "react";
import { Switch } from "../packages/ui/src/components/switch";
import { Label } from "../packages/ui/src/components/label";

export default function SwitchExample() {
  const [sync, setSync] = useState(true);
  return (
    <div className="grid gap-4">
      <div className="flex items-center gap-3">
        <Switch id="sw-sync" checked={sync} onCheckedChange={setSync} />
        <Label htmlFor="sw-sync">Sync notebook {sync ? "on" : "off"}</Label>
      </div>
      <div className="flex items-center gap-3">
        <Switch id="sw-sm" size="sm" />
        <Label htmlFor="sw-sm" size="sm">Show grid</Label>
      </div>
      <div className="flex items-center gap-3">
        <Switch id="sw-lg" size="lg" defaultChecked />
        <Label htmlFor="sw-lg" size="lg">Dark ink</Label>
      </div>
      <div className="flex items-center gap-3">
        <Switch id="sw-busy" loading />
        <Label htmlFor="sw-busy">Connecting…</Label>
      </div>
      <div className="flex items-center gap-3">
        <Switch id="sw-off" disabled />
        <Label htmlFor="sw-off" disabled>Offline mode (locked)</Label>
      </div>
    </div>
  );
}
