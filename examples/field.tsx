"use client";
import { Field } from "../packages/ui/src/components/field";
import { Input } from "../packages/ui/src/components/input";
import { Textarea } from "../packages/ui/src/components/textarea";

export default function FieldExample() {
  return (
    <div className="grid gap-6">
      <Field required>
        <Field.Label>Project name</Field.Label>
        <Field.Control>
          <Input placeholder="Kharbasha docs" />
        </Field.Control>
        <Field.Description>Shown on the public page.</Field.Description>
      </Field>
      <Field error="Enter a full email address.">
        <Field.Label optional>Email</Field.Label>
        <Field.Control>
          <Input type="email" defaultValue="ahmad@" dir="ltr" />
        </Field.Control>
        <Field.Error />
      </Field>
      <Field dir="rtl" lang="ar">
        <Field.Label>ملاحظات</Field.Label>
        <Field.Control>
          <Textarea placeholder="اكتب هون" />
        </Field.Control>
        <Field.Description>بتظهر للفريق بس.</Field.Description>
      </Field>
    </div>
  );
}
