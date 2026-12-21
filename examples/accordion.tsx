import { Accordion } from "../packages/ui/src/components/accordion";
export default function AccordionExample() {
  return (
    <div className="grid gap-4">
      {(["sm", "md", "lg"] as const).map((size) => (
        <Accordion
          key={size}
          variant={size === "md" ? "note" : "paper"}
          size={size}
          type="multiple"
          defaultValue={size === "md" ? ["first"] : []}
        >
          <Accordion.Item value="first">
            <Accordion.Trigger>What is a token?</Accordion.Trigger>
            <Accordion.Content>A reusable design value.</Accordion.Content>
          </Accordion.Item>
          <Accordion.Item value="second" disabled>
            <Accordion.Trigger>Unavailable</Accordion.Trigger>
            <Accordion.Content>Later</Accordion.Content>
          </Accordion.Item>
        </Accordion>
      ))}
    </div>
  );
}
