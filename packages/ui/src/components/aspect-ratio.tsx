import { AspectRatio as Primitive } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "../lib/utils";

const frame = cva("kh-frame overflow-hidden", {
  variants: {
    variant: { scene: "rounded-scene shadow-scene", plain: "" },
    size: { sm: "text-sm", md: "text-base", lg: "text-lg" },
    fit: { cover: "kh-frame-cover", contain: "kh-frame-contain" },
  },
  defaultVariants: { variant: "scene", size: "md", fit: "cover" },
});
export type AspectRatioProps = ComponentProps<typeof Primitive.Root> &
  VariantProps<typeof frame>;

export function AspectRatio({
  ratio = 16 / 10,
  variant,
  size,
  fit,
  className,
  ...props
}: AspectRatioProps) {
  if (!Number.isFinite(ratio) || ratio <= 0)
    throw new RangeError("AspectRatio requires a positive finite ratio");
  return (
    <Primitive.Root
      data-slot="aspect-ratio"
      data-variant={variant ?? "scene"}
      ratio={ratio}
      className={cn(frame({ variant, size, fit }), className)}
      {...props}
    />
  );
}
