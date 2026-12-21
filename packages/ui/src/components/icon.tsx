import type { LucideIcon, LucideProps } from "lucide-react";
import { cn } from "../lib/utils";

export type IconProps = Omit<LucideProps, "size" | "color" | "strokeWidth"> & {
  icon: LucideIcon;
  directional?: boolean;
  size?: "sm" | "md" | "lg";
};

export function Icon({
  icon: Glyph,
  size = "sm",
  directional,
  className,
  ...props
}: IconProps) {
  return (
    <Glyph
      aria-hidden={props["aria-label"] ? undefined : true}
      color="currentColor"
      strokeWidth="var(--stroke)"
      size={`var(--icon-${size})`}
      className={cn("shrink-0", directional && "rtl:-scale-x-100", className)}
      {...props}
    />
  );
}
