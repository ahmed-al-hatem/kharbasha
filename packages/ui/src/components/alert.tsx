import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithRef } from "react";
import { CircleCheck, CircleAlert, Info, TriangleAlert } from "lucide-react";
import { Icon } from "./icon";
import { cn } from "../lib/utils";

const icons = {
  info: Info,
  success: CircleCheck,
  warning: TriangleAlert,
  error: CircleAlert,
};
const alert = cva(
  "kh-alert flex items-start gap-3 rounded-paper shadow-small font-text rtl:leading-ar",
  {
    variants: {
      variant: {
        info: "bg-info text-info-foreground",
        success: "bg-success text-success-foreground",
        warning: "bg-warning text-warning-foreground",
        error: "bg-error text-error-foreground",
      },
      size: { sm: "p-3 text-sm", md: "p-4 text-base", lg: "p-6 text-lg" },
    },
    defaultVariants: { size: "md", variant: "info" },
  },
);
export type AlertProps = ComponentPropsWithRef<"div"> &
  VariantProps<typeof alert>;
export function AlertRoot({
  className,
  variant,
  size,
  children,
  role,
  ...props
}: AlertProps) {
  const tone = variant ?? "info";
  return (
    <div
      {...props}
      role={role ?? (tone === "error" ? "alert" : "status")}
      data-slot="alert"
      data-variant={tone}
      data-size={size ?? "md"}
      className={cn(alert({ variant, size }), className)}
    >
      <Icon icon={icons[tone]} size={size === "sm" ? "sm" : "md"} />
      <div className="flex min-w-0 flex-col gap-1 wrap-anywhere">
        {children}
      </div>
    </div>
  );
}
export function AlertTitle({
  className,
  ...props
}: ComponentPropsWithRef<"strong">) {
  return <strong {...props} className={cn("font-bold", className)} />;
}
export function AlertDescription({
  className,
  ...props
}: ComponentPropsWithRef<"div">) {
  return <div {...props} className={cn("leading-body", className)} />;
}
export const Alert = Object.assign(AlertRoot, {
  Title: AlertTitle,
  Description: AlertDescription,
});
