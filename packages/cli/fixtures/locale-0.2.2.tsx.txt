"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";

const english = {
  close: "Close",
  loading: "Loading",
  notification: "Notification",
  notifications: "Notifications ({hotkey})",
};
export type Messages = typeof english;

const arabic: Messages = {
  close: "إغلاق",
  loading: "جارٍ التحميل",
  notification: "تنبيه",
  notifications: "التنبيهات ({hotkey})",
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
