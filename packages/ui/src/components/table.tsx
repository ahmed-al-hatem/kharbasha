import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithRef } from "react";
import { cn } from "../lib/utils";

const table = cva(
  "kh-table w-full text-start font-text text-foreground rtl:leading-ar",
  {
    variants: {
      variant: {
        paper: "bg-card text-card-foreground",
        plain: "bg-background",
      },
      size: { sm: "text-sm", md: "text-mini", lg: "text-base" },
    },
    defaultVariants: { variant: "paper", size: "md" },
  },
);
export type TableProps = ComponentPropsWithRef<"table"> &
  VariantProps<typeof table> & { scrollLabel?: string };
export function TableRoot({
  className,
  size,
  variant,
  scrollLabel,
  dir,
  ...props
}: TableProps) {
  return (
    <div
      data-slot="table-container"
      dir={dir}
      className={cn(
        "min-w-0 max-w-full overflow-auto",
        variant !== "plain" && "kh-table-frame rounded-paper shadow-paper",
      )}
      role={scrollLabel ? "region" : undefined}
      tabIndex={scrollLabel ? 0 : undefined}
      aria-label={scrollLabel}
    >
      <table
        {...props}
        dir={dir}
        data-slot="table"
        data-size={size ?? "md"}
        data-variant={variant ?? "paper"}
        className={cn(table({ size, variant }), className)}
      />
    </div>
  );
}
export function TableHeader({
  className,
  ...props
}: ComponentPropsWithRef<"thead">) {
  return (
    <thead
      {...props}
      className={cn("bg-accent text-accent-foreground", className)}
    />
  );
}
export function TableBody(props: ComponentPropsWithRef<"tbody">) {
  return <tbody {...props} />;
}
export function TableFooter({
  className,
  ...props
}: ComponentPropsWithRef<"tfoot">) {
  return <tfoot {...props} className={cn("font-bold", className)} />;
}
export function TableRow({ className, ...props }: ComponentPropsWithRef<"tr">) {
  return <tr {...props} className={cn("kh-table-row", className)} />;
}
export function TableHead({
  className,
  scope = "col",
  ...props
}: ComponentPropsWithRef<"th">) {
  return (
    <th
      {...props}
      scope={scope}
      className={cn("text-start align-top font-bold", className)}
    />
  );
}
export function TableCell({
  className,
  ...props
}: ComponentPropsWithRef<"td">) {
  return <td {...props} className={cn("text-start align-top", className)} />;
}
export function TableCaption({
  className,
  ...props
}: ComponentPropsWithRef<"caption">) {
  return (
    <caption
      {...props}
      className={cn("p-3 text-start font-semibold", className)}
    />
  );
}
export const Table = Object.assign(TableRoot, {
  Header: TableHeader,
  Body: TableBody,
  Footer: TableFooter,
  Head: TableHead,
  Row: TableRow,
  Cell: TableCell,
  Caption: TableCaption,
});
