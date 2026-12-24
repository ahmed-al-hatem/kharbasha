"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ComponentPropsWithRef, type KeyboardEvent } from "react";
import { cn } from "../lib/utils";
import { useLocale } from "../lib/locale";
import { useDirection } from "../providers";
import {
  addDays,
  addMonths,
  calendarLocale,
  formatISODate,
  isBetween,
  monthGrid,
  startOfMonth,
  todayISO,
  weekStart,
  type DateRange,
} from "../lib/date";
import { Icon } from "./icon";

type Base = Omit<ComponentPropsWithRef<"div">, "defaultValue" | "onChange"> & {
  /** The first month shown, any date in it as YYYY-MM-DD. */
  month?: string;
  defaultMonth?: string;
  onMonthChange?: (month: string) => void;
  numberOfMonths?: number;
  /** Earliest and latest dates that can be picked, as YYYY-MM-DD. */
  min?: string;
  max?: string;
  isDisabled?: (date: string) => boolean;
  /** Overrides the locale's first day of the week: 0 is Sunday, 6 is Saturday. */
  weekStartsOn?: number;
  /** Latin digits by default; "arab" shows Arabic-Indic digits. */
  digits?: "latn" | "arab";
  /** Today's date, for tests and server rendering. */
  today?: string;
};
type Single = Base & {
  mode?: "single";
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
};
type Range = Base & {
  mode: "range";
  value?: DateRange;
  defaultValue?: DateRange;
  onValueChange?: (value: DateRange) => void;
};
export type CalendarProps = Single | Range;

export function Calendar(props: CalendarProps) {
  const {
    month: controlledMonth,
    defaultMonth,
    onMonthChange,
    numberOfMonths = 1,
    min,
    max,
    isDisabled,
    weekStartsOn,
    digits = "latn",
    today: givenToday,
    className,
    dir,
    mode: _mode,
    value: _value,
    defaultValue: _defaultValue,
    onValueChange: _onValueChange,
    children,
    ...rest
  } = props;
  void _mode; void _value; void _defaultValue; void _onValueChange;
  const { locale, messages } = useLocale();
  const direction = useDirection(dir === "rtl" || dir === "ltr" ? dir : undefined);
  const tag = calendarLocale(locale, digits);
  const today = givenToday ?? todayISO();
  const firstDay = weekStartsOn ?? weekStart(locale);

  const [ownSingle, setOwnSingle] = useState(props.mode === "range" ? undefined : props.defaultValue);
  const [ownRange, setOwnRange] = useState<DateRange>(props.mode === "range" ? (props.defaultValue ?? {}) : {});
  const single = props.mode === "range" ? undefined : (props.value ?? ownSingle);
  const range = props.mode === "range" ? (props.value ?? ownRange) : {};
  const anchor = single ?? range.from ?? today;

  const [ownMonth, setOwnMonth] = useState(startOfMonth(defaultMonth ?? anchor));
  const month = startOfMonth(controlledMonth ?? ownMonth);
  const setMonth = (next: string) => {
    const first = startOfMonth(next);
    if (controlledMonth === undefined) setOwnMonth(first);
    onMonthChange?.(first);
  };
  const [focused, setFocused] = useState(anchor);
  const grid = useRef<HTMLDivElement>(null);
  const keyboard = useRef(false);

  const blocked = (date: string) =>
    Boolean((min && date < min) || (max && date > max) || isDisabled?.(date));

  const pick = (date: string) => {
    if (blocked(date)) return;
    setFocused(date);
    if (props.mode === "range") {
      const next: DateRange =
        !range.from || range.to ? { from: date } : date < range.from ? { from: date, to: range.from } : { from: range.from, to: date };
      if (props.value === undefined) setOwnRange(next);
      props.onValueChange?.(next);
    } else {
      if (props.value === undefined) setOwnSingle(date);
      props.onValueChange?.(date);
    }
  };

  const months = useMemo(
    () => Array.from({ length: numberOfMonths }, (_, i) => addMonths(month, i)),
    [month, numberOfMonths],
  );
  const lastShown = addMonths(month, numberOfMonths - 1);

  const moveFocus = (date: string) => {
    keyboard.current = true;
    setFocused(date);
    if (date < month) setMonth(date);
    else if (date.slice(0, 7) > lastShown.slice(0, 7)) setMonth(addMonths(date, -(numberOfMonths - 1)));
  };
  useEffect(() => {
    if (!keyboard.current) return;
    keyboard.current = false;
    grid.current?.querySelector<HTMLButtonElement>(`[data-date="${focused}"]`)?.focus();
  }, [focused, month]);

  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const ahead = direction === "rtl" ? -1 : 1;
    const dow = (new Date(focused + "T00:00:00Z").getUTCDay() - firstDay + 7) % 7;
    const moves: Record<string, () => string> = {
      ArrowRight: () => addDays(focused, ahead),
      ArrowLeft: () => addDays(focused, -ahead),
      ArrowDown: () => addDays(focused, 7),
      ArrowUp: () => addDays(focused, -7),
      Home: () => addDays(focused, -dow),
      End: () => addDays(focused, 6 - dow),
      PageDown: () => addMonths(focused, event.shiftKey ? 12 : 1),
      PageUp: () => addMonths(focused, event.shiftKey ? -12 : -1),
    };
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    moveFocus(move());
  };

  const visibleFocus = months.some((m) => focused.slice(0, 7) === m.slice(0, 7))
    ? focused
    : months[0];

  const label = (iso: string, options: Intl.DateTimeFormatOptions) => formatISODate(iso, tag, options);
  const weekdays = monthGrid(month, firstDay)[0];

  return (
    <div
      ref={grid}
      data-slot="calendar"
      dir={direction}
      className={cn("kh-calendar inline-flex flex-col gap-2 rounded-mini bg-popover p-3 text-popover-foreground font-text text-sm shadow-paper", className)}
      {...rest}
    >
      <div className="flex flex-wrap gap-6">
        {months.map((shown, index) => {
          const title = label(shown, { month: "long", year: "numeric" });
          return (
            <div key={shown} className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                {index === 0 ? (
                  <button
                    type="button"
                    aria-label={messages.previousMonth}
                    disabled={Boolean(min && addMonths(month, -1).slice(0, 7) < min.slice(0, 7))}
                    onClick={() => setMonth(addMonths(month, -1))}
                    className="kh-calendar-nav inline-grid size-touch-target cursor-pointer place-items-center rounded-mini bg-secondary text-secondary-foreground shadow-small disabled:cursor-not-allowed"
                  >
                    <Icon icon={ChevronLeft} directional />
                  </button>
                ) : (
                  <span className="size-touch-target" />
                )}
                <span aria-live="polite" className="font-hand text-xl font-bold leading-tight rtl:text-lg rtl:leading-ar">
                  {title}
                </span>
                {index === months.length - 1 ? (
                  <button
                    type="button"
                    aria-label={messages.nextMonth}
                    disabled={Boolean(max && addMonths(month, numberOfMonths).slice(0, 7) > max.slice(0, 7))}
                    onClick={() => setMonth(addMonths(month, 1))}
                    className="kh-calendar-nav inline-grid size-touch-target cursor-pointer place-items-center rounded-mini bg-secondary text-secondary-foreground shadow-small disabled:cursor-not-allowed"
                  >
                    <Icon icon={ChevronRight} directional />
                  </button>
                ) : (
                  <span className="size-touch-target" />
                )}
              </div>
              <div role="grid" aria-label={title} onKeyDown={onKey} className="kh-calendar-grid">
                <div role="row" className="grid grid-cols-7 gap-1">
                  {weekdays.map((day) => (
                    <span
                      key={day}
                      role="columnheader"
                      aria-label={label(day, { weekday: "long" })}
                      className="grid h-8 place-items-center text-xs font-semibold text-muted-foreground"
                    >
                      {label(day, { weekday: "narrow" })}
                    </span>
                  ))}
                </div>
                {monthGrid(shown, firstDay).map((week) => (
                  <div key={week[0]} role="row" className="mt-1 grid grid-cols-7 gap-1">
                    {week.map((date) => {
                      const outside = date.slice(0, 7) !== shown.slice(0, 7);
                      if (outside && numberOfMonths > 1)
                        return <span key={date} role="gridcell" className="size-9" />;
                      const selected =
                        props.mode === "range"
                          ? date === range.from || date === range.to
                          : date === single;
                      const disabled = blocked(date);
                      return (
                        <span key={date} role="gridcell" aria-selected={selected || undefined}>
                          <button
                            type="button"
                            data-date={date}
                            tabIndex={date === visibleFocus && !outside ? 0 : -1}
                            disabled={disabled}
                            aria-label={label(date, { dateStyle: "full" })}
                            aria-current={date === today ? "date" : undefined}
                            data-outside={outside ? "" : undefined}
                            data-selected={selected ? "" : undefined}
                            data-range-start={props.mode === "range" && date === range.from ? "" : undefined}
                            data-range-end={props.mode === "range" && date === range.to ? "" : undefined}
                            data-range-middle={props.mode === "range" && isBetween(date, range.from, range.to) ? "" : undefined}
                            onClick={() => pick(date)}
                            onFocus={() => setFocused(date)}
                            className="kh-day grid size-9 cursor-pointer place-items-center rounded-mini font-medium disabled:cursor-not-allowed"
                          >
                            {label(date, { day: "numeric" })}
                          </button>
                        </span>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      {children}
    </div>
  );
}
