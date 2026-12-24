"use client";
import { DatePicker } from "../packages/ui/src/components/date-picker";
import { Field } from "../packages/ui/src/components/field";

export default function DatePickerExample() {
  return (
    <div className="grid max-w-sm gap-6">
      <Field>
        <Field.Label>Due date</Field.Label>
        <DatePicker name="due" />
        <Field.Description>Sent with the form as YYYY-MM-DD.</Field.Description>
      </Field>
      <Field invalid>
        <Field.Label>Start date</Field.Label>
        <DatePicker name="start" digits="arab" />
        <Field.Error>Pick a start date.</Field.Error>
      </Field>
    </div>
  );
}
