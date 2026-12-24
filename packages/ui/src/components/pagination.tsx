"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Slot } from "radix-ui";
import type { ComponentPropsWithRef } from "react";
import { cn } from "../lib/utils";
import { useLocale } from "../lib/locale";
import { Icon } from "./icon";

export function PaginationRoot({
  className,
  ...props
}: ComponentPropsWithRef<"nav">) {
  const { messages } = useLocale();
  return (
    <nav
      data-slot="pagination"
      aria-label={messages.pagination}
      className={cn("kh-pagination font-text text-foreground", className)}
      {...props}
    />
  );
}

export function PaginationContent({
  className,
  ...props
}: ComponentPropsWithRef<"ul">) {
  return (
    <ul
      className={cn("m-0 flex list-none flex-wrap items-center gap-2 p-0", className)}
      {...props}
    />
  );
}

export function PaginationItem(props: ComponentPropsWithRef<"li">) {
  return <li {...props} />;
}

export type PaginationLinkProps = ComponentPropsWithRef<"a"> & {
  asChild?: boolean;
  /** Marks the current page with aria-current="page". */
  isActive?: boolean;
  /** Renders the link as unavailable, for the first or last page. */
  disabled?: boolean;
};
export function PaginationLink({
  asChild,
  isActive,
  disabled,
  className,
  href,
  ...props
}: PaginationLinkProps) {
  const Anchor = asChild ? Slot.Root : "a";
  return (
    <Anchor
      data-slot="pagination-link"
      aria-current={isActive ? "page" : undefined}
      aria-disabled={disabled || undefined}
      data-disabled={disabled ? "" : undefined}
      href={disabled ? undefined : href}
      className={cn(
        "kh-page inline-flex min-h-touch-target min-w-touch-target items-center justify-center gap-1 rounded-mini px-2 font-semibold text-foreground no-underline",
        className,
      )}
      {...props}
    />
  );
}

export function PaginationPrevious({
  children,
  iconOnly,
  className,
  ...props
}: PaginationLinkProps & { iconOnly?: boolean }) {
  const { messages } = useLocale();
  return (
    <PaginationLink
      aria-label={iconOnly ? messages.previousPage : undefined}
      className={cn("kh-page-edge px-3", className)}
      {...props}
    >
      <Icon icon={ChevronLeft} directional />
      {!iconOnly && (children ?? <span>{messages.previous}</span>)}
    </PaginationLink>
  );
}

export function PaginationNext({
  children,
  iconOnly,
  className,
  ...props
}: PaginationLinkProps & { iconOnly?: boolean }) {
  const { messages } = useLocale();
  return (
    <PaginationLink
      aria-label={iconOnly ? messages.nextPage : undefined}
      className={cn("kh-page-edge px-3", className)}
      {...props}
    >
      {!iconOnly && (children ?? <span>{messages.next}</span>)}
      <Icon icon={ChevronRight} directional />
    </PaginationLink>
  );
}

export function PaginationEllipsis({
  className,
  ...props
}: ComponentPropsWithRef<"span">) {
  const { messages } = useLocale();
  return (
    <span
      data-slot="pagination-ellipsis"
      className={cn(
        "inline-flex min-h-touch-target min-w-touch-target items-center justify-center font-hand text-xl text-muted-foreground",
        className,
      )}
      {...props}
    >
      <span aria-hidden="true">…</span>
      <span className="sr-only">{messages.morePages}</span>
    </span>
  );
}

export const Pagination = Object.assign(PaginationRoot, {
  Root: PaginationRoot,
  Content: PaginationContent,
  Item: PaginationItem,
  Link: PaginationLink,
  Previous: PaginationPrevious,
  Next: PaginationNext,
  Ellipsis: PaginationEllipsis,
});
