"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";

const english = {
  close: "Close",
  loading: "Loading",
  notification: "Notification",
  notifications: "Notifications ({hotkey})",
  optional: "(optional)",
  pagination: "Pagination",
  previous: "Previous",
  next: "Next",
  previousPage: "Go to previous page",
  nextPage: "Go to next page",
  morePages: "More pages",
  search: "Search",
  noResults: "No results",
  add: "Add “{value}”",
  remove: "Remove {value}",
  select: "Select…",
  previousMonth: "Previous month",
  nextMonth: "Next month",
  today: "Today",
  clear: "Clear",
  apply: "Apply",
  pickDate: "Pick a date",
  pickRange: "Pick dates",
  dropFiles: "Drop files here, or",
  browseFiles: "choose from your device",
  fileLimit: "Up to {size} each",
  fileTooLarge: "{name} is larger than {size}",
  fileTypeRejected: "{name} isn't an allowed file type",
  tooManyFiles: "You can add up to {count} files",
  uploading: "Uploading {name}",
  uploaded: "{name} uploaded",
  uploadFailed: "{name} didn't upload",
};
export type Messages = typeof english;

const arabic: Messages = {
  close: "إغلاق",
  loading: "جارٍ التحميل",
  notification: "تنبيه",
  notifications: "التنبيهات ({hotkey})",
  optional: "(اختياري)",
  pagination: "ترقيم الصفحات",
  previous: "السابق",
  next: "التالي",
  previousPage: "الصفحة السابقة",
  nextPage: "الصفحة التالية",
  morePages: "صفحات أخرى",
  search: "بحث",
  noResults: "ما في نتائج",
  add: "أضف «{value}»",
  remove: "شيل {value}",
  select: "اختار…",
  previousMonth: "الشهر السابق",
  nextMonth: "الشهر التالي",
  today: "اليوم",
  clear: "امسح",
  apply: "طبّق",
  pickDate: "اختار تاريخ",
  pickRange: "اختار المدة",
  dropFiles: "اسحب الملفات لهون، أو",
  browseFiles: "اختار من جهازك",
  fileLimit: "لحد {size} للملف",
  fileTooLarge: "{name} أكبر من {size}",
  fileTypeRejected: "نوع {name} مو مسموح",
  tooManyFiles: "فيك تضيف لحد {count} ملفات",
  uploading: "عم يرفع {name}",
  uploaded: "انرفع {name}",
  uploadFailed: "ما انرفع {name}",
};

const LocaleContext = createContext({ locale: "en", messages: english });

export type LocaleProviderProps = {
  locale: string;
  messages?: Partial<Messages>;
  children: ReactNode;
};

/** Language is independent of direction. Consumers can override each string. */
export function LocaleProvider({
  locale,
  messages,
  children,
}: LocaleProviderProps) {
  const value = useMemo(() => {
    const base = new Intl.Locale(locale).language === "ar" ? arabic : english;
    return { locale, messages: { ...base, ...messages } };
  }, [locale, messages]);
  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale() {
  return useContext(LocaleContext);
}
