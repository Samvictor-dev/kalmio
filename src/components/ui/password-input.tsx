"use client";

import { forwardRef, useState, type ComponentPropsWithoutRef } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ViewIcon, ViewOffIcon } from "@hugeicons/core-free-icons";
import { inputClassName } from "@/components/ui/form-field";

type PasswordFieldProps = Omit<ComponentPropsWithoutRef<"input">, "type" | "id"> & {
  id: string;
  label: string;
  error?: string;
  errorClassName?: string;
  toggleClassName?: string;
};

export const PasswordField = forwardRef<HTMLInputElement, PasswordFieldProps>(
  function PasswordField(
    {
      id,
      label,
      error,
      errorClassName = "text-destructive",
      toggleClassName = "text-muted-foreground hover:text-foreground",
      className,
      ...inputProps
    },
    ref,
  ) {
    const [visible, setVisible] = useState(false);

    return (
      <div className="block">
        <label htmlFor={id} className="mb-1 block text-sm font-medium">
          {label}
        </label>
        <span className="relative block">
          <input
            {...inputProps}
            ref={ref}
            id={id}
            type={visible ? "text" : "password"}
            className={`${className ?? inputClassName} pr-11`}
          />
          <button
            type="button"
            onClick={() => setVisible((current) => !current)}
            aria-label={visible ? "Hide password" : "Show password"}
            title={visible ? "Hide password" : "Show password"}
            className={`absolute inset-y-0 right-0 inline-flex w-10 items-center justify-center rounded-r-lg transition focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 ${toggleClassName}`}
          >
            <HugeiconsIcon
              icon={visible ? ViewOffIcon : ViewIcon}
              size={18}
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </button>
        </span>
        {error && <span className={`mt-1 block text-xs ${errorClassName}`}>{error}</span>}
      </div>
    );
  },
);
