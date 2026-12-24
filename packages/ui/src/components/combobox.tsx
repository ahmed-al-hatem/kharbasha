"use client";
import { Popover as Primitive } from "radix-ui";
import { Check, ChevronsUpDown, Plus, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { cn } from "../lib/utils";
import { useLocale } from "../lib/locale";
import { useDirection } from "../providers";
import { Icon } from "./icon";
import { useField } from "./field";
import {
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
  CommandRoot,
} from "./command";

export type ComboboxOption = {
  value: string;
  label: string;
  keywords?: string[];
  disabled?: boolean;
};

type Shared = {
  options: ComboboxOption[];
  placeholder?: string;
  searchPlaceholder?: string;
  /** Shown when nothing matches. */
  empty?: ReactNode;
  /** Offers to add the typed text when nothing matches. */
  onCreate?: (text: string) => void;
  name?: string;
  form?: string;
  disabled?: boolean;
  invalid?: boolean;
  id?: string;
  dir?: "ltr" | "rtl";
  className?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  portalContainer?: HTMLElement | null;
};
type Single = Shared & {
  multiple?: false;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
};
type Multiple = Shared & {
  multiple: true;
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
};
export type ComboboxProps = Single | Multiple;

const fill = (template: string, value: string) => template.replace("{value}", value);

/** A Select you can search, built from Popover and Command. Works in plain forms through `name`. */
export function Combobox(props: ComboboxProps) {
  const {
    options,
    placeholder,
    searchPlaceholder,
    empty,
    onCreate,
    name,
    form,
    invalid,
    className,
    portalContainer,
  } = props;
  const field = useField();
  const { messages } = useLocale();
  const direction = useDirection(props.dir);
  const disabled = props.disabled ?? field?.disabled ?? false;
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const initial = props.multiple ? (props.defaultValue ?? []) : props.defaultValue ? [props.defaultValue] : [];
  const [own, setOwn] = useState<string[]>(initial);
  const selected =
    props.value === undefined
      ? own
      : Array.isArray(props.value)
        ? props.value
        : props.value
          ? [props.value]
          : [];
  const commit = (next: string[]) => {
    if (props.value === undefined) setOwn(next);
    if (props.multiple) props.onValueChange?.(next);
    else props.onValueChange?.(next[0] ?? "");
  };
  const toggle = (value: string) => {
    if (props.multiple)
      commit(selected.includes(value) ? selected.filter((v) => v !== value) : [...selected, value]);
    else {
      commit([value]);
      setOpen(false);
    }
    setQuery("");
  };
  const labelOf = (value: string) => options.find((o) => o.value === value)?.label ?? value;
  const isInvalid = invalid ?? field?.invalid;
  const described = field
    ? [field.described && field.descriptionId, field.errored && field.errorId].filter(Boolean).join(" ")
    : "";
  const trigger = (
    <Primitive.Trigger
      id={props.id ?? field?.id}
      role="combobox"
      disabled={disabled}
      aria-label={props["aria-label"]}
      aria-labelledby={props["aria-labelledby"]}
      aria-invalid={isInvalid || undefined}
      aria-describedby={described || undefined}
      data-placeholder={selected.length === 0 ? "" : undefined}
      className="kh-combobox-trigger flex min-h-touch-target min-w-0 flex-1 cursor-pointer items-center justify-between gap-2 bg-transparent text-start font-text text-current outline-none disabled:cursor-not-allowed"
    >
      <span className="min-w-0 truncate">
        {props.multiple
          ? selected.length === 0 && (placeholder ?? messages.select)
          : selected.length
            ? labelOf(selected[0])
            : (placeholder ?? messages.select)}
      </span>
      <Icon icon={ChevronsUpDown} className="shrink-0 text-muted-foreground" />
    </Primitive.Trigger>
  );
  return (
    <Primitive.Root open={open} onOpenChange={(next) => { setOpen(next); if (!next) setQuery(""); }}>
      <Primitive.Anchor asChild>
        <div
          data-slot="combobox"
          data-state={open ? "open" : "closed"}
          data-invalid={isInvalid ? "" : undefined}
          data-disabled={disabled ? "" : undefined}
          dir={direction}
          className={cn(
            "kh-combobox flex w-full min-w-0 flex-wrap items-center gap-1 rounded-paper bg-input px-3 py-1 text-input-foreground shadow-small font-text text-dialog",
            className,
          )}
        >
          {props.multiple &&
            selected.map((value) => (
              <span
                key={value}
                className="kh-combobox-chip inline-flex items-center gap-1 rounded-mini bg-info ps-2 text-sm font-semibold text-info-foreground"
              >
                {labelOf(value)}
                <button
                  type="button"
                  disabled={disabled}
                  aria-label={fill(messages.remove, labelOf(value))}
                  onClick={() => commit(selected.filter((v) => v !== value))}
                  className="inline-grid size-7 cursor-pointer place-items-center rounded-mini"
                >
                  <Icon icon={X} />
                </button>
              </span>
            ))}
          {trigger}
        </div>
      </Primitive.Anchor>
      <Primitive.Portal container={portalContainer}>
        <Primitive.Content
          data-slot="combobox-content"
          aria-label={props["aria-label"] ?? messages.search}
          dir={direction}
          align="start"
          sideOffset={6}
          className="kh-combobox-content kh-popover rounded-mini shadow-paper bg-popover p-0 text-popover-foreground"
        >
          <CommandRoot query={query} onQueryChange={setQuery} className="bg-transparent">
            <CommandInput
              placeholder={searchPlaceholder}
              onKeyDown={(event) => {
                if (props.multiple && event.key === "Backspace" && !query && selected.length) {
                  event.preventDefault();
                  commit(selected.slice(0, -1));
                }
              }}
            />
            <CommandList aria-label={props["aria-label"]} aria-multiselectable={props.multiple || undefined}>
              {options.map((option) => (
                <CommandItem
                  key={option.value}
                  value={option.label}
                  keywords={[option.value, ...(option.keywords ?? [])]}
                  disabled={option.disabled}
                  onSelect={() => toggle(option.value)}
                  data-checked={selected.includes(option.value) ? "" : undefined}
                  className="ps-8"
                >
                  <span className="absolute inset-y-0 start-2 flex items-center">
                    {selected.includes(option.value) && <Icon icon={Check} />}
                  </span>
                  {option.label}
                </CommandItem>
              ))}
              {onCreate && query.trim() && !options.some((o) => o.label.toLocaleLowerCase() === query.trim().toLocaleLowerCase()) ? (
                <CommandItem
                  value={query}
                  onSelect={() => {
                    onCreate(query.trim());
                    setQuery("");
                  }}
                  className="ps-8"
                >
                  <span className="absolute inset-y-0 start-2 flex items-center">
                    <Icon icon={Plus} />
                  </span>
                  {fill(messages.add, query.trim())}
                </CommandItem>
              ) : (
                <CommandEmpty>{empty}</CommandEmpty>
              )}
            </CommandList>
          </CommandRoot>
        </Primitive.Content>
      </Primitive.Portal>
      {name &&
        (selected.length ? selected : [""]).map((value, index) => (
          <input
            key={value + index}
            type="hidden"
            name={name}
            form={form}
            value={value}
            disabled={disabled}
          />
        ))}
    </Primitive.Root>
  );
}
