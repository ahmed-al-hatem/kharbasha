"use client"

import { Tabs as Primitive } from "radix-ui"
import { cva, type VariantProps } from "class-variance-authority"
import type { ComponentProps } from "react"
import { cn } from "../lib/utils"

const tabs = cva("kh-tabs flex gap-3", {
  variants: {
    size: { sm: "text-sm", md: "text-dialog", lg: "text-lg" },
    variant: { paper: "kh-tabs-paper", note: "kh-tabs-note" },
  },
  defaultVariants: { size: "md", variant: "paper" },
})

export type TabsProps = ComponentProps<typeof Primitive.Root> & VariantProps<typeof tabs>

export function TabsRoot({ variant, size, className, ...props }: TabsProps) {
  return <Primitive.Root className={cn(tabs({ variant, size }), className)} {...props} />
}

export function TabsList({ className, ...props }: ComponentProps<typeof Primitive.List>) {
  return <Primitive.List className={cn(
    "kh-tabs-list flex flex-wrap gap-2 self-start rounded-mini p-2 bg-muted text-foreground",
    className,
  )} {...props} />
}

export function TabsTrigger({ className, ...props }: ComponentProps<typeof Primitive.Trigger>) {
  return <Primitive.Trigger className={cn(
    "kh-tab cursor-pointer rounded-mini px-3 py-2 enabled:hover:underline disabled:cursor-not-allowed disabled:text-muted-foreground",
    className,
  )} {...props} />
}

export function TabsContent({ className, ...props }: ComponentProps<typeof Primitive.Content>) {
  return <Primitive.Content className={cn("kh-tabs-panel flex-1", className)} {...props} />
}

export const Tabs = Object.assign(TabsRoot, {
  Root: TabsRoot, List: TabsList, Trigger: TabsTrigger, Content: TabsContent,
})
