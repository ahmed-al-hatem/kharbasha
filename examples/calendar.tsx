"use client";
import { useState } from "react";
import { Calendar } from "../packages/ui/src/components/calendar";
import type { DateRange } from "../packages/ui/src/lib/date";

export default function CalendarExample() {
  const [day, setDay] = useState<string>();
  const [range, setRange] = useState<DateRange>({});
  return (
    <div className="flex flex-wrap items-start gap-6">
      <div className="grid gap-2">
        <Calendar value={day} onValueChange={setDay} />
        <p className="text-sm text-muted-foreground">Picked: {day ?? "nothing yet"}</p>
      </div>
      <Calendar mode="range" value={range} onValueChange={setRange} isDisabled={(date) => new Date(date + "T00:00:00Z").getUTCDay() === 5} />
    </div>
  );
}
