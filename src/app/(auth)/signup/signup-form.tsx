"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signup } from "@/server/actions/auth-actions";
import { FormField, inputClassName } from "@/components/ui/form-field";
import { PasswordField } from "@/components/ui/password-input";
import { signupSchema, type SignupInput } from "@/lib/validations/auth";

export function SignupForm() {
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupInput>({
    resolver: zodResolver(signupSchema),
  });

  return (
    <form
      className="space-y-4"
      onSubmit={handleSubmit((data) =>
        startTransition(async () => {
          setError(null);
          const result = await signup(data);
          if (!result.ok) setError(result.error);
        }),
      )}
    >
      <FormField label="Full name" error={errors.name?.message}>
        <input {...register("name")} className={inputClassName} placeholder="Jane Doe" />
      </FormField>
      <FormField label="Email" error={errors.email?.message}>
        <input
          {...register("email")}
          type="email"
          autoComplete="email"
          className={inputClassName}
          placeholder="jane@company.com"
        />
      </FormField>
      <FormField label="Organisation" error={errors.organisation?.message}>
        <input
          {...register("organisation")}
          className={inputClassName}
          placeholder="Acme Inc."
        />
      </FormField>
      <PasswordField
        {...register("password")}
        id="signup-password"
        label="Password"
        error={errors.password?.message}
        autoComplete="new-password"
        className={inputClassName}
        placeholder="At least 12 characters"
      />

      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}

      <button
        disabled={pending}
        className="w-full rounded-lg bg-primary py-2.5 text-sm font-medium text-primary-foreground transition hover:bg-primary/90 disabled:opacity-60"
      >
        {pending ? "Creating account…" : "Create account"}
      </button>
    </form>
  );
}
