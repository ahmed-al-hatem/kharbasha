"use client";
import { useState } from "react";
import { Checkbox } from "../packages/ui/src/components/checkbox";
import { Label } from "../packages/ui/src/components/label";

const tasks = ["Sketch the layout", "Pick a typeface", "Build a prototype"];

export default function CheckboxExample() {
  const [done, setDone] = useState<string[]>([tasks[0]]);
  const all = done.length === tasks.length ? true : done.length ? "indeterminate" : false;
  return (
    <div className="grid gap-3">
      <div className="flex items-center gap-3">
        <Checkbox
          id="cb-all"
          size="lg"
          checked={all}
          onCheckedChange={(v) => setDone(v === true ? tasks : [])}
        />
        <Label htmlFor="cb-all" size="lg">All tasks</Label>
      </div>
      {tasks.map((task, i) => (
        <div key={task} className="flex items-center gap-3 ps-6">
          <Checkbox
            id={"cb-" + i}
            checked={done.includes(task)}
            onCheckedChange={(v) =>
              setDone((d) => (v === true ? [...d, task] : d.filter((t) => t !== task)))
            }
          />
          <Label htmlFor={"cb-" + i}>{task}</Label>
        </div>
      ))}
      <div className="flex items-center gap-3">
        <Checkbox id="cb-terms" invalid aria-describedby="cb-terms-error" />
        <Label htmlFor="cb-terms">Accept the terms</Label>
      </div>
      <p id="cb-terms-error" className="text-sm">Required before you continue.</p>
      <div className="flex items-center gap-3">
        <Checkbox id="cb-off" size="sm" disabled defaultChecked />
        <Label htmlFor="cb-off" size="sm" disabled>Synced (locked)</Label>
      </div>
    </div>
  );
}
