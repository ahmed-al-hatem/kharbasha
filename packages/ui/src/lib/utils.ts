import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const merge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["chip","code","mini","dialog","lead","step","chapter","hero","hero-compact"],
      shadow: ["paper","card","small","pressed","dialog","hover","card-hover","scene"],
      font: ["hand","text","mono"]
    },
  },
});

export function cn(...values: ClassValue[]) {
  return merge(clsx(values));
}
