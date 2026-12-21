import { AspectRatio } from "../packages/ui/src/components/aspect-ratio";
export default function Example() {
  return (
    <div className="flex flex-col gap-4">
      <AspectRatio>
        <div className="grid h-full place-items-center font-hand text-chapter">
          16 × 10
        </div>
      </AspectRatio>
      <AspectRatio variant="plain" size="sm" fit="contain" ratio={4}>
        Plain frame
      </AspectRatio>
      <AspectRatio size="lg" ratio={4}>
        Large caption
      </AspectRatio>
    </div>
  );
}
