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
  // CSS variables are invalid in SVG presentation attributes (WebKit logs an
  // error). The base stylesheet sizes icons through data-kh-icon with zero
  // specificity, so component rules such as `.kh-button svg` still win.
  return (
    <Glyph
      aria-hidden={props["aria-label"] ? undefined : true}
      color="currentColor"
      data-kh-icon={size}
      className={cn("shrink-0", directional && "rtl:-scale-x-100", className)}
      {...props}
    />
  );
}
