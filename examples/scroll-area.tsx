import { ScrollArea } from "../packages/ui/src/components/scroll-area";
export default function Example() {
  return (
    <div className="grid gap-3">
      <ScrollArea label="Notebook" className="h-24">
        {Array.from({ length: 10 }, (_, i) => (
          <p className="p-2" key={i}>
            Notebook entry {i + 1}
          </p>
        ))}
      </ScrollArea>
      <ScrollArea
        variant="plain"
        size="sm"
        label="Chapters"
        orientation="horizontal"
      >
        <p className="whitespace-nowrap pb-4">
          Paper · Ink · Composition · Color and tone · Lettering · Page layout ·
          Finishing touches
        </p>
      </ScrollArea>
      <ScrollArea
        label="Both axes"
        size="lg"
        orientation="both"
        className="h-20"
      >
        <p className="whitespace-nowrap">
          Scroll with the arrow keys to explore a long caption in both
          directions.
        </p>
      </ScrollArea>
    </div>
  );
}
