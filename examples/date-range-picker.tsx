"use client";
import { DateRangePicker } from "../packages/ui/src/components/date-range-picker";
import { Field } from "../packages/ui/src/components/field";
import { addDays, startOfMonth, addMonths, todayISO } from "../packages/ui/src/lib/date";

const today = todayISO();
const presets = [
  { label: "Last 7 days", range: { from: addDays(today, -6), to: today } },
  { label: "Last 30 days", range: { from: addDays(today, -29), to: today } },
  { label: "This month", range: { from: startOfMonth(today), to: addDays(addMonths(startOfMonth(today), 1), -1) } },
];

export default function DateRangePickerExample() {
  return (
    <div className="grid max-w-md gap-6">
      <Field>
        <Field.Label>Report period</Field.Label>
        <DateRangePicker name="period" presets={presets} />
        <Field.Description>Sends periodFrom and periodTo.</Field.Description>
      </Field>
    </div>
  );
}
