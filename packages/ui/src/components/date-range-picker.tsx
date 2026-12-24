"use client";
import { Popover as Primitive } from "radix-ui";
import { CalendarRange, ChevronDown } from "lucide-react";
import { useState } from "react";
import { cn } from "../lib/utils";
import { useLocale } from "../lib/locale";
import { useDirection } from "../providers";
import { calendarLocale, formatISODate, type DateRange } from "../lib/date";
import { Icon } from "./icon";
import { useField } from "./field";
import { Calendar } from "./calendar";
import { buttonVariants } from "./button";

export type DateRangePreset = { label: string; range: DateRange };

export type DateRangePickerProps = {
  value?: DateRange;
  defaultValue?: DateRange;
  onValueChange?: (value: DateRange) => void;
  /** Shortcuts listed beside the calendar. */
  presets?: DateRangePreset[];
  /** Sends `${name}From` and `${name}To` hidden inputs. */
  name?: string;
  form?: string;
  placeholder?: string;
  numberOfMonths?: number;
  min?: string;
  max?: string;
  isDisabled?: (date: string) => boolean;
  weekStartsOn?: number;
  digits?: "latn" | "arab";
  disabled?: boolean;
  invalid?: boolean;
  id?: string;
  dir?: "ltr" | "rtl";
  className?: string;
  today?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  portalContainer?: HTMLElement | null;
};

/** Picks a start and end date. Values are ISO dates (YYYY-MM-DD). */
export function DateRangePicker({
  value,
  defaultValue,
  onValueChange,
  presets = [],
  name,
  form,
  placeholder,
  numberOfMonths = 2,
  disabled,
  invalid,
  id,
  dir,
  className,
  today,
  digits = "latn",
  portalContainer,
  ...calendar
}: DateRangePickerProps) {
  const field = useField();
  const { locale, messages } = useLocale();
  const direction = useDirection(dir);
  const [open, setOpen] = useState(false);
  const [own, setOwn] = useState<DateRange>(defaultValue ?? {});
  const current = value ?? own;
  const [draft, setDraft] = useState<DateRange>(current);
  const commit = (next: DateRange) => {
    if (value === undefined) setOwn(next);
    onValueChange?.(next);
  };
  const tag = calendarLocale(locale, digits);
  const text = (range: DateRange) =>
    range.from && range.to
      ? new Intl.DateTimeFormat(tag, { timeZone: "UTC", day: "numeric", month: "short", year: "numeric" }).formatRange(
          new Date(range.from + "T00:00:00Z"),
          new Date(range.to + "T00:00:00Z"),
        )
      : range.from
        ? formatISODate(range.from, tag, { day: "numeric", month: "short", year: "numeric" })
        : "";
  const isDisabled = disabled ?? field?.disabled ?? false;
  const isInvalid = invalid ?? field?.invalid;
  const described = field
    ? [field.described && field.descriptionId, field.errored && field.errorId].filter(Boolean).join(" ")
    : "";
  const sameRange = (a: DateRange, b: DateRange) => a.from === b.from && a.to === b.to;
  return (
    <Primitive.Root
      open={open}
      onOpenChange={(next) => {
        if (next) setDraft(current);
        setOpen(next);
      }}
    >
      <Primitive.Trigger
        id={id ?? field?.id}
        disabled={isDisabled}
        aria-label={calendar["aria-label"]}
        aria-labelledby={calendar["aria-labelledby"]}
        aria-invalid={isInvalid || undefined}
        aria-describedby={described || undefined}
        data-placeholder={current.from ? undefined : ""}
        dir={direction}
        className={cn(
          "kh-date-trigger inline-flex w-full min-w-0 min-h-touch-target items-center gap-2 cursor-pointer rounded-paper border-border bg-input px-4 py-2 font-text text-base text-input-foreground text-start shadow-small leading-body disabled:cursor-not-allowed data-placeholder:text-muted-foreground",
          className,
        )}
      >
        <Icon icon={CalendarRange} />
        <span className="min-w-0 flex-1 truncate">{text(current) || (placeholder ?? messages.pickRange)}</span>
        <Icon icon={ChevronDown} className="shrink-0 text-muted-foreground" />
      </Primitive.Trigger>
      <Primitive.Portal container={portalContainer}>
        <Primitive.Content
          data-slot="date-range-picker-content"
          aria-label={messages.pickRange}
          dir={direction}
          align="start"
          sideOffset={6}
          className="kh-date-content outline-none"
        >
          <div className="kh-range-panel flex flex-wrap items-start gap-3 rounded-mini bg-popover p-3 text-popover-foreground shadow-paper">
            {presets.length > 0 && (
              <div role="group" aria-label={messages.pickRange} className="kh-range-presets flex flex-col gap-1 pe-3">
                {presets.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    aria-pressed={sameRange(preset.range, draft)}
                    onClick={() => setDraft(preset.range)}
                    className="kh-range-preset min-h-touch-target cursor-pointer rounded-lg px-3 text-start text-sm"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            )}
            <Calendar
              mode="range"
              value={draft}
              onValueChange={setDraft}
              numberOfMonths={numberOfMonths}
              defaultMonth={draft.from}
              today={today}
              digits={digits}
              dir={direction}
              min={calendar.min}
              max={calendar.max}
              isDisabled={calendar.isDisabled}
              weekStartsOn={calendar.weekStartsOn}
              className="bg-transparent p-0 shadow-none"
            >
              <div className="kh-calendar-footer flex flex-wrap items-center justify-between gap-2 pt-2">
                <span aria-live="polite" className="text-sm text-muted-foreground">
                  {text(draft)}
                </span>
                <button
                  type="button"
                  disabled={!draft.from}
                  className={buttonVariants({ size: "sm" })}
                  onClick={() => {
                    commit(draft.to ? draft : { from: draft.from, to: draft.from });
                    setOpen(false);
                  }}
                >
                  {messages.apply}
                </button>
              </div>
            </Calendar>
          </div>
        </Primitive.Content>
      </Primitive.Portal>
      {name && (
        <>
          <input type="hidden" name={name + "From"} form={form} value={current.from ?? ""} disabled={isDisabled} />
          <input type="hidden" name={name + "To"} form={form} value={current.to ?? ""} disabled={isDisabled} />
        </>
      )}
    </Primitive.Root>
  );
}
