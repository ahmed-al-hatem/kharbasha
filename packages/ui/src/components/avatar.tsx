"use client";

import { cva, type VariantProps } from "class-variance-authority";
import { Avatar as Primitive } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "../lib/utils";

const avatar = cva(
  "inline-grid shrink-0 place-items-center overflow-hidden rounded-circle font-text font-bold align-middle",
  {
    variants: {
      variant: {
        default: "bg-faint text-ink",
        accent: "bg-accent text-accent-foreground",
        info: "bg-info text-info-foreground",
      },
      size: {
        sm: "size-9 text-sm",
        md: "size-11 text-lg",
        lg: "size-14 text-xl",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
);

export type AvatarProps = ComponentProps<typeof Primitive.Root> &
  VariantProps<typeof avatar>;

export function AvatarRoot({
  variant,
  size,
  className,
  ...props
}: AvatarProps) {
  return (
    <Primitive.Root
      {...props}
      className={cn(avatar({ variant, size }), className)}
    />
  );
}

export type AvatarImageProps = ComponentProps<typeof Primitive.Image> & {
  alt: string;
};

export function AvatarImage({ className, ...props }: AvatarImageProps) {
  return (
    <Primitive.Image
      {...props}
      className={cn("size-full object-cover", className)}
    />
  );
}

export type AvatarFallbackProps = ComponentProps<typeof Primitive.Fallback>;

export function AvatarFallback({ className, ...props }: AvatarFallbackProps) {
  return (
    <Primitive.Fallback
      {...props}
      className={cn("grid size-full place-items-center", className)}
    />
  );
}

export const Avatar = Object.assign(AvatarRoot, {
  Root: AvatarRoot,
  Image: AvatarImage,
  Fallback: AvatarFallback,
});
