"use client";
import { Slider as Primitive } from "radix-ui";
import { useState, type ComponentProps } from "react";
import { cn } from "../lib/utils";
import { useLocale } from "../lib/locale";
import { useDirection } from "../providers";
import { useField } from "./field";
import { numberLocale } from "../lib/date";

export type SliderMark = { value: number; label?: string };

export type SliderProps = Omit<ComponentProps<typeof Primitive.Root>, "children" | "asChild" | "dir"> & {
  dir?: "ltr" | "rtl";
  /** Names each thumb for assistive tech, in order. Needed for ranges, like ["Minimum", "Maximum"]. */
  thumbLabels?: string[];
  /** Shows the value on a yellow note while a thumb is held or focused. */
  showValue?: boolean;
  /** How values read in the note and to screen readers. */
  format?: Intl.NumberFormatOptions;
  /** Ticks under the track, with optional text. */
  marks?: SliderMark[];
  invalid?: boolean;
  /** Latin digits by default; "arab" shows Arabic-Indic digits. */
  digits?: "latn" | "arab";
};

/** One value or a range. Pass an array with two numbers for a range. */
export function Slider({
  className,
  dir,
  value,
  defaultValue,
  min = 0,
  max = 100,
  orientation = "horizontal",
  thumbLabels,
  showValue = false,
  format,
  marks,
  disabled,
  invalid,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledby,
  onValueChange,
  digits = "latn",
  ...props
}: SliderProps) {
  const [own, setOwn] = useState(defaultValue ?? [min]);
  const values = value ?? own;
  const field = useField();
  const { locale } = useLocale();
  const direction = useDirection(dir);
  const number = new Intl.NumberFormat(numberLocale(locale, digits), format);
  const isDisabled = disabled ?? field?.disabled ?? false;
  const isInvalid = invalid ?? field?.invalid;
  const described = field
    ? [field.described && field.descriptionId, field.errored && field.errorId].filter(Boolean).join(" ")
    : "";
  const labelledBy = ariaLabelledby ?? (field && !ariaLabel ? field.labelId : undefined);
  const vertical = orientation === "vertical";
  const percent = (n: number) => ((n - min) / (max - min)) * 100;
  return (
    <div
      data-slot="slider"
      data-orientation={orientation}
      dir={direction}
      className={cn("kh-slider relative flex touch-none select-none", vertical ? "h-full min-h-40 flex-col items-center" : "w-full flex-col", className)}
    >
      <Primitive.Root
        {...props}
        value={values}
        onValueChange={(next) => {
          if (value === undefined) setOwn(next);
          onValueChange?.(next);
        }}
        min={min}
        max={max}
        orientation={orientation}
        dir={direction}
        disabled={isDisabled}
        data-invalid={isInvalid ? "" : undefined}
        className={cn(
          "relative flex grow items-center",
          vertical ? "h-full w-touch-target flex-col justify-center" : "h-touch-target w-full",
        )}
      >
        <Primitive.Track
          className={cn(
            "kh-slider-track relative grow overflow-hidden rounded-full bg-background",
            vertical ? "h-full w-2" : "h-2 w-full",
          )}
        >
          <Primitive.Range className={cn("kh-slider-range absolute bg-primary", vertical ? "w-full" : "h-full")} />
        </Primitive.Track>
        {values.map((current, index) => (
          <Primitive.Thumb
            key={index}
            aria-label={thumbLabels?.[index] ?? ariaLabel}
            aria-labelledby={thumbLabels?.[index] || ariaLabel ? undefined : labelledBy}
            aria-describedby={described || undefined}
            aria-invalid={isInvalid || undefined}
            aria-valuetext={format ? number.format(current) : undefined}
            className="kh-slider-thumb group relative block size-6 cursor-grab rounded-full bg-card shadow-small active:cursor-grabbing data-disabled:cursor-not-allowed"
          >
            {showValue && (
              <ThumbValue text={number.format(current)} vertical={vertical} />
            )}
          </Primitive.Thumb>
        ))}
      </Primitive.Root>
      {marks && marks.length > 0 && (
        <div aria-hidden className={cn("kh-slider-marks relative text-xs text-muted-foreground", vertical ? "hidden" : "h-6 w-full")}>
          {marks.map((mark) => (
            <span
              key={mark.value}
              className="kh-slider-mark absolute top-0 flex -translate-x-1/2 flex-col items-center gap-1 rtl:translate-x-1/2"
              style={{ insetInlineStart: percent(mark.value) + "%" }}
            >
              <span className="kh-slider-tick block h-2" />
              {mark.label}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function ThumbValue({ text, vertical }: { text: string; vertical: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        "kh-slider-value pointer-events-none absolute whitespace-nowrap rounded-mini bg-note-yellow px-2 py-0.5 font-hand text-sm font-bold text-note-ink shadow-small",
        vertical ? "start-full top-1/2 ms-3 -translate-y-1/2" : "bottom-full start-1/2 mb-2 -translate-x-1/2 rtl:translate-x-1/2",
      )}
    >
      {text}
    </span>
  );
}
