"use client"

import { Tooltip as Primitive } from "radix-ui"
import { cva, type VariantProps } from "class-variance-authority"
import type { ComponentProps } from "react"
import { cn } from "../lib/utils"
import { useDirection } from "../providers"

const caption = cva("kh-tooltip rounded-mini shadow-small font-hand font-bold rtl:leading-ar", {
  variants: {
    variant: { note: "bg-accent text-accent-foreground", paper: "bg-popover text-popover-foreground" },
    size: { sm: "px-2 py-1 text-lg", md: "px-3 py-2 text-xl", lg: "px-4 py-3 text-2xl" },
  },
  defaultVariants: { variant: "note", size: "md" },
})

export type TooltipProps = ComponentProps<typeof Primitive.Root>
export type TooltipContentProps = ComponentProps<typeof Primitive.Content> & VariantProps<typeof caption> & {
  portalContainer?: ComponentProps<typeof Primitive.Portal>["container"]
}

export function TooltipContent({ className, variant, size, dir, portalContainer, forceMount, ...props }: TooltipContentProps) {
  const direction = useDirection(dir === "rtl" || dir === "ltr" ? dir : undefined)
  return (
    <Primitive.Portal container={portalContainer} forceMount={forceMount}>
      <Primitive.Content dir={direction} className={cn(caption({ variant, size }), className)} {...props} />
    </Primitive.Portal>
  )
}

export const TooltipProvider = Primitive.Provider
export const TooltipTrigger = Primitive.Trigger
export const Tooltip = Object.assign(function Tooltip(props: TooltipProps) {
  return <Primitive.Root {...props} />
}, {
  Provider: TooltipProvider, Root: Primitive.Root, Trigger: TooltipTrigger, Content: TooltipContent,
})
