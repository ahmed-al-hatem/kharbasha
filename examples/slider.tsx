"use client";
import { Slider } from "../packages/ui/src/components/slider";
import { Field } from "../packages/ui/src/components/field";

export default function SliderExample() {
  return (
    <div className="grid max-w-md gap-8">
      <Field>
        <Field.Label>Volume</Field.Label>
        <Slider name="volume" defaultValue={[40]} showValue />
      </Field>
      <Field>
        <Field.Label>Price</Field.Label>
        <Slider
          name="price"
          defaultValue={[20, 80]}
          max={200}
          step={5}
          showValue
          format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}
          thumbLabels={["Lowest price", "Highest price"]}
          marks={[{ value: 0, label: "$0" }, { value: 100, label: "$100" }, { value: 200, label: "$200" }]}
        />
      </Field>
      <Slider aria-label="Disabled" defaultValue={[60]} disabled />
    </div>
  );
}
