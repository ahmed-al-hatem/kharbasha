"use client";
import { CircleAlert, FileText, Upload, X } from "lucide-react";
import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ClipboardEvent,
  type DragEvent,
} from "react";
import { cn } from "../lib/utils";
import { useLocale } from "../lib/locale";
import { useDirection } from "../providers";
import { Icon } from "./icon";
import { useField } from "./field";
import { Progress } from "./progress";
import { numberLocale } from "../lib/date";

export type FileRejection = { file: File; reason: "type" | "size" | "count" };
type Upload = { progress: number; status: "uploading" | "done" | "error"; error?: string };

export type FileUploadProps = {
  /** Same format as the native accept attribute: ".pdf,image/*". */
  accept?: string;
  multiple?: boolean;
  /** Largest file in bytes. */
  maxSize?: number;
  maxFiles?: number;
  value?: File[];
  defaultValue?: File[];
  onValueChange?: (files: File[]) => void;
  onReject?: (rejections: FileRejection[]) => void;
  /** Uploads one file. Call `report` with 0 to 100; throw to show an error. The kit never sends files itself. */
  onUpload?: (file: File, report: (progress: number) => void) => Promise<void> | void;
  /** Keeps the picked files in a native file input, for plain forms and Server Actions. */
  name?: string;
  form?: string;
  disabled?: boolean;
  invalid?: boolean;
  id?: string;
  dir?: "ltr" | "rtl";
  className?: string;
  /** Replaces the line under the prompt, such as "PNG or JPG, up to 5 MB". */
  hint?: string;
  "aria-label"?: string;
};

const fill = (template: string, values: Record<string, string>) =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? "");

function formatBytes(bytes: number, locale: string) {
  const units = ["byte", "kilobyte", "megabyte", "gigabyte"] as const;
  let size = bytes;
  let unit = 0;
  while (size >= 1000 && unit < units.length - 1) {
    size /= 1000;
    unit += 1;
  }
  return new Intl.NumberFormat(locale, {
    style: "unit",
    unit: units[unit],
    unitDisplay: "short",
    maximumFractionDigits: unit === 0 ? 0 : 1,
  }).format(size);
}

function accepts(file: File, accept?: string) {
  if (!accept) return true;
  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();
  return accept
    .split(",")
    .map((part) => part.trim().toLowerCase())
    .filter(Boolean)
    .some((rule) =>
      rule.startsWith(".")
        ? name.endsWith(rule)
        : rule.endsWith("/*")
          ? type.startsWith(rule.slice(0, -1))
          : type === rule,
    );
}

/** A drop zone and a list of picked files. Drop, paste or choose files; the upload itself is yours. */
export function FileUpload({
  accept,
  multiple = true,
  maxSize,
  maxFiles,
  value,
  defaultValue,
  onValueChange,
  onReject,
  onUpload,
  name,
  form,
  disabled,
  invalid,
  id,
  dir,
  className,
  hint,
  "aria-label": ariaLabel,
}: FileUploadProps) {
  const field = useField();
  const { locale: language, messages } = useLocale();
  const locale = numberLocale(language);
  const direction = useDirection(dir);
  const input = useRef<HTMLInputElement>(null);
  const hintId = useId();
  const [own, setOwn] = useState<File[]>(defaultValue ?? []);
  const files = value ?? own;
  const [uploads, setUploads] = useState(() => new Map<File, Upload>());
  const [errors, setErrors] = useState<string[]>([]);
  const [announcement, setAnnouncement] = useState("");
  const [dragging, setDragging] = useState(0);
  const isDisabled = disabled ?? field?.disabled ?? false;
  const isInvalid = invalid ?? field?.invalid;
  const limit = maxFiles ?? (multiple ? Infinity : 1);
  const described = [hintId, field?.described && field.descriptionId, field?.errored && field.errorId]
    .filter(Boolean)
    .join(" ");

  // Keep the native input in step with the list, so a plain form submits what is shown.
  useEffect(() => {
    const element = input.current;
    if (!element || !name || typeof DataTransfer === "undefined") return;
    try {
      const transfer = new DataTransfer();
      files.forEach((file) => transfer.items.add(file));
      element.files = transfer.files;
    } catch {
      // Older browsers can't set files; the list still works with onValueChange.
    }
  }, [files, name]);

  const previews = useMemo(() => {
    const map = new Map<File, string>();
    if (typeof URL === "undefined" || typeof URL.createObjectURL !== "function") return map;
    files.forEach((file) => {
      if (file.type.startsWith("image/")) map.set(file, URL.createObjectURL(file));
    });
    return map;
  }, [files]);
  useEffect(() => () => previews.forEach((url) => URL.revokeObjectURL(url)), [previews]);

  const setUpload = (file: File, next: Upload | undefined) =>
    setUploads((all) => {
      const copy = new Map(all);
      if (next) copy.set(file, next);
      else copy.delete(file);
      return copy;
    });

  const commit = (next: File[]) => {
    if (value === undefined) setOwn(next);
    onValueChange?.(next);
  };

  const add = (incoming: File[]) => {
    if (isDisabled || incoming.length === 0) return;
    const rejections: FileRejection[] = [];
    const accepted: File[] = [];
    for (const file of incoming) {
      if (!accepts(file, accept)) rejections.push({ file, reason: "type" });
      else if (maxSize !== undefined && file.size > maxSize) rejections.push({ file, reason: "size" });
      else if ((multiple ? files.length : 0) + accepted.length >= limit) rejections.push({ file, reason: "count" });
      else accepted.push(file);
    }
    const reasons = rejections.map(({ file, reason }) =>
      reason === "type"
        ? fill(messages.fileTypeRejected, { name: file.name })
        : reason === "size"
          ? fill(messages.fileTooLarge, { name: file.name, size: formatBytes(maxSize ?? 0, locale) })
          : fill(messages.tooManyFiles, { count: new Intl.NumberFormat(locale).format(limit) }),
    );
    setErrors([...new Set(reasons)]);
    if (rejections.length) onReject?.(rejections);
    if (accepted.length === 0) {
      setAnnouncement(reasons.join(". "));
      return;
    }
    commit(multiple ? [...files, ...accepted] : accepted);
    setAnnouncement(reasons.join(". "));
    if (!onUpload) return;
    accepted.forEach(async (file) => {
      setUpload(file, { progress: 0, status: "uploading" });
      setAnnouncement(fill(messages.uploading, { name: file.name }));
      try {
        await onUpload(file, (progress) =>
          setUpload(file, { progress: Math.max(0, Math.min(100, progress)), status: "uploading" }),
        );
        setUpload(file, { progress: 100, status: "done" });
        setAnnouncement(fill(messages.uploaded, { name: file.name }));
      } catch (error) {
        const reason = error instanceof Error && error.message ? error.message : fill(messages.uploadFailed, { name: file.name });
        setUpload(file, { progress: 0, status: "error", error: reason });
        setAnnouncement(reason);
      }
    });
  };

  const remove = (file: File) => {
    commit(files.filter((item) => item !== file));
    setUpload(file, undefined);
    setErrors([]);
  };

  const onDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(0);
    add(Array.from(event.dataTransfer.files));
  };
  const onPaste = (event: ClipboardEvent<HTMLButtonElement>) => {
    const pasted = Array.from(event.clipboardData.files);
    if (pasted.length) {
      event.preventDefault();
      add(pasted);
    }
  };

  const limitText =
    hint ?? (maxSize !== undefined ? fill(messages.fileLimit, { size: formatBytes(maxSize, locale) }) : "");

  return (
    <div data-slot="file-upload" dir={direction} className={cn("kh-file-upload flex min-w-0 flex-col gap-3", className)}>
      <div
        data-dragging={dragging > 0 ? "" : undefined}
        data-disabled={isDisabled ? "" : undefined}
        data-invalid={isInvalid ? "" : undefined}
        onDragEnter={(event) => {
          event.preventDefault();
          if (!isDisabled) setDragging((count) => count + 1);
        }}
        onDragOver={(event) => event.preventDefault()}
        onDragLeave={() => setDragging((count) => Math.max(0, count - 1))}
        onDrop={onDrop}
        className="kh-file-zone rounded-paper bg-card"
      >
        <button
          type="button"
          id={id ?? field?.id}
          disabled={isDisabled}
          aria-label={ariaLabel}
          aria-describedby={described || undefined}
          aria-invalid={isInvalid || undefined}
          onClick={() => input.current?.click()}
          onPaste={onPaste}
          className="kh-file-trigger flex w-full cursor-pointer flex-col items-center gap-2 rounded-paper px-6 py-8 text-center font-text disabled:cursor-not-allowed"
        >
          <span aria-hidden className="kh-file-icon grid size-12 place-items-center rounded-full bg-note-yellow text-note-ink shadow-small">
            <Icon icon={Upload} />
          </span>
          <span className="text-base">
            {messages.dropFiles} <span className="kh-file-browse font-semibold underline">{messages.browseFiles}</span>
          </span>
        </button>
        <p id={hintId} className="pb-4 text-center text-sm text-muted-foreground empty:hidden">
          {limitText}
        </p>
      </div>
      <input
        ref={input}
        type="file"
        hidden
        tabIndex={-1}
        name={name}
        form={form}
        accept={accept}
        multiple={multiple}
        disabled={isDisabled}
        onChange={(event) => {
          const picked = Array.from(event.currentTarget.files ?? []);
          // Reset so the same file can be picked again; the effect above refills it.
          if (!name) event.currentTarget.value = "";
          add(picked);
        }}
      />
      {errors.length > 0 && (
        <ul className="kh-file-errors flex flex-col gap-1 rounded-mini bg-error px-3 py-2 text-sm text-error-foreground">
          {errors.map((error) => (
            <li key={error} className="flex items-start gap-2">
              <Icon icon={CircleAlert} className="mt-0.5 shrink-0" />
              {error}
            </li>
          ))}
        </ul>
      )}
      {files.length > 0 && (
        <ul className="flex flex-col gap-2">
          {files.map((file, index) => {
            const upload = uploads.get(file);
            const preview = previews.get(file);
            return (
              <li
                key={file.name + file.size + file.lastModified + index}
                data-status={upload?.status}
                className="kh-file-item flex items-center gap-3 rounded-mini bg-card px-3 py-2 shadow-small"
              >
                {preview ? (
                  <img src={preview} alt="" className="kh-file-preview size-10 shrink-0 rounded-sm object-cover" />
                ) : (
                  <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-sm bg-muted text-muted-foreground">
                    <Icon icon={FileText} />
                  </span>
                )}
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <span className="truncate text-sm font-medium">{file.name}</span>
                  <span className="text-xs text-muted-foreground">{formatBytes(file.size, locale)}</span>
                  {upload?.status === "uploading" && (
                    <Progress
                      variant="task"
                      value={upload.progress}
                      aria-label={fill(messages.uploading, { name: file.name })}
                    />
                  )}
                  {upload?.status === "error" && (
                    <span className="kh-file-item-error flex items-center gap-1 text-xs text-destructive">
                      <Icon icon={CircleAlert} className="shrink-0" />
                      {upload.error}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  disabled={isDisabled}
                  aria-label={fill(messages.remove, { value: file.name })}
                  onClick={() => remove(file)}
                  className="kh-file-remove grid size-touch-target shrink-0 cursor-pointer place-items-center rounded-mini text-muted-foreground disabled:cursor-not-allowed"
                >
                  <Icon icon={X} />
                </button>
              </li>
            );
          })}
        </ul>
      )}
      <p role="status" className="sr-only">
        {announcement}
      </p>
    </div>
  );
}
