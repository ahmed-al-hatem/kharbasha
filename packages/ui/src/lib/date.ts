/** Dates are ISO strings (YYYY-MM-DD) so they never shift with time zones. */
export type DateRange = { from?: string; to?: string };

const pad = (n: number) => String(n).padStart(2, "0");

export function toISODate(date: Date) {
  return date.getUTCFullYear() + "-" + pad(date.getUTCMonth() + 1) + "-" + pad(date.getUTCDate());
}

/** Today in the user's own calendar day, as an ISO date. */
export function todayISO(now = new Date()) {
  return now.getFullYear() + "-" + pad(now.getMonth() + 1) + "-" + pad(now.getDate());
}

export function parseISODate(value: string) {
  const [y, m, d] = value.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

export function addDays(value: string, days: number) {
  const date = parseISODate(value);
  date.setUTCDate(date.getUTCDate() + days);
  return toISODate(date);
}

/** Moves by whole months and keeps the day inside the new month. */
export function addMonths(value: string, months: number) {
  const date = parseISODate(value);
  const day = date.getUTCDate();
  date.setUTCDate(1);
  date.setUTCMonth(date.getUTCMonth() + months);
  const last = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0)).getUTCDate();
  date.setUTCDate(Math.min(day, last));
  return toISODate(date);
}

export const startOfMonth = (value: string) => value.slice(0, 8) + "01";

/** 0 = Sunday … 6 = Saturday, from the locale where the browser knows it. */
export function weekStart(locale: string): number {
  const info = new Intl.Locale(locale) as Intl.Locale & {
    getWeekInfo?: () => { firstDay: number };
    weekInfo?: { firstDay: number };
  };
  const firstDay = info.getWeekInfo?.().firstDay ?? info.weekInfo?.firstDay;
  if (firstDay) return firstDay % 7;
  const language = info.language;
  if (language === "ar" || language === "fa") return 6;
  return ["US", "CA", "JP", "BR", "IL", "IN"].includes(info.region ?? "") || !info.region ? 0 : 1;
}

export function dayOfWeek(value: string) {
  return parseISODate(value).getUTCDay();
}

/** Six-week grid of ISO dates for the month that holds `month`. */
export function monthGrid(month: string, firstDay: number) {
  const first = startOfMonth(month);
  const offset = (dayOfWeek(first) - firstDay + 7) % 7;
  const start = addDays(first, -offset);
  return Array.from({ length: 6 }, (_, week) =>
    Array.from({ length: 7 }, (_, day) => addDays(start, week * 7 + day)),
  );
}

/** Adds the Gregorian calendar and the chosen digits to a locale. */
export function calendarLocale(locale: string, digits: "latn" | "arab" = "latn") {
  const base = new Intl.Locale(locale);
  return new Intl.Locale(base.baseName, { calendar: "gregory", numberingSystem: digits }).toString();
}

/** Adds the chosen digits to a locale, for numbers outside dates. */
export function numberLocale(locale: string, digits: "latn" | "arab" = "latn") {
  return new Intl.Locale(new Intl.Locale(locale).baseName, { numberingSystem: digits }).toString();
}

export function formatISODate(
  value: string,
  locale: string,
  options: Intl.DateTimeFormatOptions,
) {
  return new Intl.DateTimeFormat(locale, { timeZone: "UTC", ...options }).format(parseISODate(value));
}

export const isBefore = (a: string, b: string) => a < b;
export const isBetween = (value: string, from?: string, to?: string) =>
  Boolean(from && to && value > from && value < to);
