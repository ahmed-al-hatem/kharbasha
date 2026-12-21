"use client";
import { RadioGroup } from "../packages/ui/src/components/radio-group";
import { Label } from "../packages/ui/src/components/label";

const papers = [
  ["grid", "Squared paper"],
  ["lined", "Lined paper"],
  ["dotted", "Dotted paper"],
  ["plain", "Plain (sold out)"],
] as const;

export default function RadioGroupExample() {
  return (
    <div className="grid gap-6">
      <RadioGroup aria-label="Paper" name="paper" defaultValue="grid">
        {papers.map(([value, text]) => (
          <div key={value} className="flex items-center gap-3">
            <RadioGroup.Item id={"rg-" + value} value={value} disabled={value === "plain"} />
            <Label htmlFor={"rg-" + value} disabled={value === "plain"}>{text}</Label>
          </div>
        ))}
      </RadioGroup>
      <RadioGroup aria-label="Size" orientation="horizontal" defaultValue="a5">
        {["a4", "a5", "a6"].map((value) => (
          <div key={value} className="flex items-center gap-2">
            <RadioGroup.Item id={"rg-" + value} value={value} size="lg" />
            <Label htmlFor={"rg-" + value} size="lg">{value.toUpperCase()}</Label>
          </div>
        ))}
      </RadioGroup>
    </div>
  );
}
