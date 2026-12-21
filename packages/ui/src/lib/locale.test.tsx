import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { Toast } from "../components/toast";
import { LocaleProvider } from "./locale";
import { formatDate, formatNumber } from "./format";

it("translates built-in toast text, including regional Arabic, and lets applications override it", () => {
  const demo = (locale: string, close?: string) => (
    <LocaleProvider locale={locale} messages={close ? { close } : undefined}>
      <Toast.Provider duration={Infinity}>
        <Toast>
          <Toast.Title>OK</Toast.Title>
          <Toast.Close />
        </Toast>
        <Toast.Viewport />
      </Toast.Provider>
    </LocaleProvider>
  );
  const { rerender } = render(demo("ar-SY"));
  expect(screen.getByRole("button", { name: "إغلاق" })).toBeInTheDocument();
  expect(screen.getByRole("region", { name: /التنبيهات/ })).toBeInTheDocument();
  rerender(demo("fr", "Fermer"));
  expect(screen.getByRole("button", { name: "Fermer" })).toBeInTheDocument();
});

it("handles different number systems, UTC defaults, and explicit zones", () => {
  expect(formatNumber(123, "ar-u-nu-arab")).toBe("١٢٣");
  expect(formatNumber(123, "en")).toBe("123");
  expect(formatDate(0, "en-US", { year: "numeric" })).toBe("1970");
  expect(
    formatDate(0, "en-US", { timeZone: "America/New_York", year: "numeric" }),
  ).toBe("1969");
});
