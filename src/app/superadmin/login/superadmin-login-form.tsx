"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { FormField } from "@/components/ui/form-field";
import { PasswordField } from "@/components/ui/password-input";
import { loginSchema, type LoginInput } from "@/lib/validations/auth";

const inputClassName =
  "w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-2 text-sm text-white outline-none focus:border-white";

export function SuperAdminLoginForm() {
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
      className="mt-6 space-y-4"
      onSubmit={handleSubmit((data) =>
        startTransition(async () => {
          setError(null);
          try {
            const result = await signIn("superadmin-credentials", {
              ...data,
              redirect: false,
            });
            if (result?.error) {
              setError("Invalid email or password");
              return;
            }
            router.replace("/superadmin");
            router.refresh();
          } catch {
            setError("Unable to sign in. Please try again.");
          }
        }),
      )}
    >
      <FormField
        label="Email"
        error={errors.email?.message}
        errorClassName="text-red-400"
      >
        <input
          {...register("email")}
          type="email"
          autoComplete="username"
          className={inputClassName}
        />
      </FormField>
      <PasswordField
        {...register("password")}
        id="superadmin-password"
        label="Password"
        error={errors.password?.message}
        errorClassName="text-red-400"
        toggleClassName="text-neutral-400 hover:text-white"
        autoComplete="current-password"
        className={inputClassName}
      />
      {error && <p role="alert" className="text-sm text-red-400">{error}</p>}
      <button
        disabled={pending}
        className="w-full rounded-lg bg-white py-2.5 text-sm font-medium text-neutral-950 disabled:opacity-60"
      >
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
