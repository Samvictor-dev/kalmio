import type { ReactNode } from "react";

type FormFieldProps = {
  label: string;
  error?: string;
  errorClassName?: string;
  children: ReactNode;
};

export const inputClassName =
  "w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring/40";

export function FormField({
  label,
  error,
  errorClassName = "text-destructive",
  children,
}: FormFieldProps) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium">{label}</span>
      {children}
      {error && <span className={`mt-1 block text-xs ${errorClassName}`}>{error}</span>}
    </label>
  );
}
