"use client";
import { CircleAlert } from "lucide-react";
import { Slot } from "radix-ui";
import {
  createContext,
  useContext,
  useEffect,
  useId,
  useState,
  type ComponentProps,
  type ComponentPropsWithRef,
} from "react";
import { cn } from "../lib/utils";
import { useLocale } from "../lib/locale";
import { Label, type LabelProps } from "./label";
import { Icon } from "./icon";

type FieldState = {
  id: string;
  /** Id of the FieldLabel, for controls that a native label can't name. */
  labelId: string;
  descriptionId: string;
  errorId: string;
  invalid: boolean;
  required: boolean;
  disabled: boolean;
  error?: string;
  described: boolean;
  errored: boolean;
  setDescribed: (on: boolean) => void;
  setErrored: (on: boolean) => void;
};
const FieldContext = createContext<FieldState | null>(null);

/** Reads the surrounding Field, if any. Custom controls use it to wire their own ids. */
export function useField() {
  return useContext(FieldContext);
}

export type FieldProps = ComponentPropsWithRef<"div"> & {
  /** Id given to the control. Defaults to a generated id. */
  controlId?: string;
  invalid?: boolean;
  required?: boolean;
  disabled?: boolean;
  /** Error text shown by FieldError. Setting it also marks the control invalid. */
  error?: string;
};

export function FieldRoot({
  controlId,
  invalid,
  required = false,
  disabled = false,
  error,
  className,
  ...props
}: FieldProps) {
  const auto = useId();
  const [described, setDescribed] = useState(false);
  const [errored, setErrored] = useState(false);
  const id = controlId ?? "kh-field" + auto.replace(/:/g, "");
  const state: FieldState = {
    id,
    labelId: id + "-label",
    descriptionId: id + "-description",
    errorId: id + "-error",
    invalid: Boolean(invalid) || Boolean(error),
    required,
    disabled,
    error,
    described,
    errored,
    setDescribed,
    setErrored,
  };
  return (
    <FieldContext.Provider value={state}>
      <div
        data-slot="field"
        data-invalid={state.invalid ? "" : undefined}
        data-disabled={disabled ? "" : undefined}
        className={cn("kh-field flex min-w-0 flex-col gap-1", className)}
        {...props}
      />
    </FieldContext.Provider>
  );
}

export type FieldLabelProps = LabelProps & {
  /** Adds a quiet "(optional)" note after the text. */
  optional?: boolean;
};
export function FieldLabel({ optional, children, ...props }: FieldLabelProps) {
  const field = useField();
  const { messages } = useLocale();
  return (
    <Label
      htmlFor={field?.id}
      id={field?.labelId}
      required={field?.required}
      disabled={field?.disabled}
      {...props}
    >
      {children}
      {optional && (
        <span className="kh-field-optional font-normal text-sm text-muted-foreground">
          {messages.optional}
        </span>
      )}
    </Label>
  );
}

/** Gives its only child the field's id, aria-describedby, aria-invalid, required and disabled. */
export function FieldControl(props: ComponentProps<typeof Slot.Root>) {
  const field = useField();
  if (!field) return <Slot.Root {...props} />;
  const described = [
    field.described && field.descriptionId,
    field.errored && field.errorId,
  ]
    .filter(Boolean)
    .join(" ");
  // Slot's types only list HTML attributes shared by every element.
  const control: Record<string, unknown> = {
    id: field.id,
    "aria-describedby": described || undefined,
    "aria-invalid": field.invalid || undefined,
    required: field.required || undefined,
    disabled: field.disabled || undefined,
  };
  return <Slot.Root {...control} {...props} />;
}

export function FieldDescription({
  className,
  ...props
}: ComponentPropsWithRef<"p">) {
  const field = useField();
  const register = field?.setDescribed;
  useEffect(() => {
    register?.(true);
    return () => register?.(false);
  }, [register]);
  return (
    <p
      id={field?.descriptionId}
      data-slot="field-description"
      className={cn("kh-field-description m-0 text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

/** Shows its children, or the Field's error. Renders nothing while there is no message. */
export function FieldError({
  className,
  children,
  ...props
}: ComponentPropsWithRef<"p">) {
  const field = useField();
  const text = children ?? field?.error;
  const register = field?.setErrored;
  const shown = Boolean(text);
  useEffect(() => {
    register?.(shown);
    return () => register?.(false);
  }, [register, shown]);
  if (!text) return null;
  return (
    <p
      id={field?.errorId}
      data-slot="field-error"
      className={cn(
        "kh-field-error m-0 inline-flex w-fit items-center gap-1 rounded-mini bg-error px-2 text-sm text-error-foreground",
        className,
      )}
      {...props}
    >
      <Icon icon={CircleAlert} />
      {text}
    </p>
  );
}

export const Field = Object.assign(FieldRoot, {
  Root: FieldRoot,
  Label: FieldLabel,
  Control: FieldControl,
  Description: FieldDescription,
  Error: FieldError,
});
