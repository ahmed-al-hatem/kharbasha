"use client";
import { Popover as Primitive } from "radix-ui";
import { CalendarDays, ChevronDown } from "lucide-react";
import { useState } from "react";
import { cn } from "../lib/utils";
import { useLocale } from "../lib/locale";
import { useDirection } from "../providers";
import { calendarLocale, formatISODate, todayISO } from "../lib/date";
import { Icon } from "./icon";
import { useField } from "./field";
import { Calendar } from "./calendar";
import { buttonVariants } from "./button";

export type DatePickerProps = {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  name?: string;
  form?: string;
  placeholder?: string;
  min?: string;
  max?: string;
  isDisabled?: (date: string) => boolean;
  weekStartsOn?: number;
  digits?: "latn" | "arab";
  /** How the picked date reads in the field. */
  format?: Intl.DateTimeFormatOptions;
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

/** A field that opens a Calendar. The value is an ISO date (YYYY-MM-DD). */
export function DatePicker({
  value,
  defaultValue,
  onValueChange,
  name,
  form,
  placeholder,
  format = { weekday: "long", day: "numeric", month: "long", year: "numeric" },
  disabled,
  invalid,
  id,
  dir,
  className,
  today,
  portalContainer,
  digits = "latn",
  ...calendar
}: DatePickerProps) {
  const field = useField();
  const { locale, messages } = useLocale();
  const direction = useDirection(dir);
  const [open, setOpen] = useState(false);
  const [own, setOwn] = useState(defaultValue ?? "");
  const current = value ?? own;
  const set = (next: string) => {
    if (value === undefined) setOwn(next);
    onValueChange?.(next);
  };
  const isDisabled = disabled ?? field?.disabled ?? false;
  const isInvalid = invalid ?? field?.invalid;
  const described = field
    ? [field.described && field.descriptionId, field.errored && field.errorId].filter(Boolean).join(" ")
    : "";
  const shown = current ? formatISODate(current, calendarLocale(locale, digits), format) : "";
  return (
    <Primitive.Root open={open} onOpenChange={setOpen}>
      <Primitive.Trigger
        id={id ?? field?.id}
        disabled={isDisabled}
        aria-label={calendar["aria-label"]}
        aria-labelledby={calendar["aria-labelledby"]}
        aria-invalid={isInvalid || undefined}
        aria-describedby={described || undefined}
        data-placeholder={current ? undefined : ""}
        dir={direction}
        className={cn(
          "kh-date-trigger inline-flex w-full min-w-0 min-h-touch-target items-center gap-2 cursor-pointer rounded-paper border-border bg-input px-4 py-2 font-text text-base text-input-foreground text-start shadow-small leading-body disabled:cursor-not-allowed data-placeholder:text-muted-foreground",
          className,
        )}
      >
        <Icon icon={CalendarDays} />
        <span className="min-w-0 flex-1 truncate">{shown || (placeholder ?? messages.pickDate)}</span>
        <Icon icon={ChevronDown} className="shrink-0 text-muted-foreground" />
      </Primitive.Trigger>
      <Primitive.Portal container={portalContainer}>
        <Primitive.Content
          data-slot="date-picker-content"
          aria-label={messages.pickDate}
          dir={direction}
          align="start"
          sideOffset={6}
          className="kh-date-content outline-none"
        >
          <Calendar
            value={current || undefined}
            onValueChange={(date) => {
              set(date);
              setOpen(false);
            }}
            today={today}
            digits={digits}
            dir={direction}
            min={calendar.min}
            max={calendar.max}
            isDisabled={calendar.isDisabled}
            weekStartsOn={calendar.weekStartsOn}
          >
            <div className="kh-calendar-footer flex items-center justify-between gap-2 pt-2">
              <button
                type="button"
                className={buttonVariants({ variant: "secondary", size: "sm" })}
                onClick={() => {
                  set(today ?? todayISO());
                  setOpen(false);
                }}
              >
                {messages.today}
              </button>
              <button
                type="button"
                className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "shadow-none")}
                onClick={() => set("")}
              >
                {messages.clear}
              </button>
            </div>
          </Calendar>
        </Primitive.Content>
      </Primitive.Portal>
      {name && <input type="hidden" name={name} form={form} value={current} disabled={isDisabled} />}
    </Primitive.Root>
  );
}
