"use client";
import { useState } from "react";
import { Combobox } from "../packages/ui/src/components/combobox";
import { Field } from "../packages/ui/src/components/field";

const cities = [
  { value: "damascus", label: "Damascus", keywords: ["دمشق"] },
  { value: "aleppo", label: "Aleppo", keywords: ["حلب"] },
  { value: "homs", label: "Homs", keywords: ["حمص"] },
  { value: "latakia", label: "Latakia", keywords: ["اللاذقية"], disabled: true },
];

export default function ComboboxExample() {
  const [tags, setTags] = useState([
    { value: "react", label: "React" },
    { value: "tailwind", label: "Tailwind CSS" },
    { value: "radix", label: "Radix UI" },
  ]);
  return (
    <div className="grid gap-6">
      <Field>
        <Field.Label>City</Field.Label>
        <Combobox options={cities} name="city" placeholder="Pick a city" />
        <Field.Description>Search in English or Arabic.</Field.Description>
      </Field>
      <Field>
        <Field.Label>Stack</Field.Label>
        <Combobox
          multiple
          name="stack"
          options={tags}
          defaultValue={["react", "tailwind"]}
          onCreate={(text) =>
            setTags((all) => [...all, { value: text.toLowerCase(), label: text }])
          }
        />
      </Field>
    </div>
  );
}
