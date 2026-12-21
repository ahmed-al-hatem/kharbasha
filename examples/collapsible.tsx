import { Collapsible } from "../packages/ui/src/components/collapsible";
export default function CollapsibleExample() {
  return (
    <div className="grid gap-4">
      {(["sm", "md", "lg"] as const).map((size) => (
        <Collapsible
          key={size}
          variant={size === "md" ? "note" : "paper"}
          size={size}
          disabled={size === "lg"}
          defaultOpen={size === "md"}
        >
          <Collapsible.Trigger>What is a token?</Collapsible.Trigger>
          <Collapsible.Content>A reusable design value.</Collapsible.Content>
        </Collapsible>
      ))}
    </div>
  );
}
