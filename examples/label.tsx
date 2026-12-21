"use client";
import { Label } from "../packages/ui/src/components/label";
import { Input } from "../packages/ui/src/components/input";

export default function LabelExample() {
  return (
    <div className="grid gap-4">
      <div className="grid gap-2">
        <Label htmlFor="label-title" required>
          Notebook title
        </Label>
        <Input id="label-title" required placeholder="Field notes" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="label-ar" size="lg">
          اسم الدفتر
        </Label>
        <Input id="label-ar" dir="rtl" placeholder="ملاحظات" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="label-off" size="sm" disabled>
          Archived
        </Label>
        <Input id="label-off" disabled defaultValue="Locked" />
      </div>
    </div>
  );
}
