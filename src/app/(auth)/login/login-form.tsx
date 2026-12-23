"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { FormField, inputClassName } from "@/components/ui/form-field";
import { PasswordField } from "@/components/ui/password-input";
import { loginSchema, type LoginInput } from "@/lib/validations/auth";

export function LoginForm() {
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  });

  return (
    <form
      className="space-y-4"
      onSubmit={handleSubmit((data) =>
        startTransition(async () => {
          setError(null);
          try {
            const result = await signIn("user-credentials", { ...data, redirect: false });
            if (result?.error) {
              setError("Invalid email or password");
              return;
            }

            const requested = new URLSearchParams(window.location.search).get("callbackUrl");
            const destination =
              requested?.startsWith("/") &&
              !requested.startsWith("//") &&
              !requested.includes("\\")
                ? requested
                : "/dashboard";
            router.replace(destination);
            router.refresh();
          } catch {
            setError("We couldn’t log you in. Please try again.");
          }
        }),
      )}
    >
      <FormField label="Email" error={errors.email?.message}>
        <input {...register("email")} type="email" autoComplete="email" className={inputClassName} />
      </FormField>
      <PasswordField
        {...register("password")}
        id="login-password"
        label="Password"
        error={errors.password?.message}
        autoComplete="current-password"
        className={inputClassName}
      />

      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}

      <button
        disabled={pending}
        className="w-full rounded-lg bg-primary py-2.5 text-sm font-medium text-primary-foreground transition hover:bg-primary/90 disabled:opacity-60"
      >
        {pending ? "Logging in…" : "Log in"}
      </button>
    </form>
  );
}
