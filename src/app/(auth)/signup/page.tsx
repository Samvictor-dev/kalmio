"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signupSchema, type SignupInput } from "@/lib/validations/auth";
import { signup } from "@/server/actions/auth-actions";
import { useTransition, useState } from "react";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { BrandLink } from "@/components/brand-link";

export default function SignupPage() {
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const { register, handleSubmit, formState: { errors } } = useForm<SignupInput>({
    resolver: zodResolver(signupSchema),
  });

  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-50 px-4">
      <div className="fixed right-5 top-5 z-50">
        <ThemeToggle />
      </div>
      <div className="w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm">
        <BrandLink />
        <h1 className="text-2xl font-semibold tracking-tight">Create your workspace</h1>
        <p className="mt-1 text-sm text-neutral-500">Start managing projects with Kalmio.</p>

        <form
          className="mt-6 space-y-4"
          onSubmit={handleSubmit((data) =>
            startTransition(async () => {
              setError(null);
              const res = await signup(data);
              if (!res.ok) setError(res.error);
            })
          )}
        >
          <Field label="Full name" error={errors.name?.message}>
            <input {...register("name")} className={inputCls} placeholder="Jane Doe" />
          </Field>
          <Field label="Email" error={errors.email?.message}>
            <input {...register("email")} type="email" className={inputCls} placeholder="jane@company.com" />
          </Field>
          <Field label="Organisation" error={errors.organisation?.message}>
            <input {...register("organisation")} className={inputCls} placeholder="Acme Inc." />
          </Field>
          <Field label="Password" error={errors.password?.message}>
            <input {...register("password")} type="password" autoComplete="new-password" className={inputCls} placeholder="At least 12 characters" />
          </Field>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            disabled={pending}
            className="w-full rounded-lg bg-primary py-2.5 text-sm font-medium text-primary-foreground transition hover:bg-primary/90 disabled:opacity-60"
          >
            {pending ? "Creating account…" : "Create account"}
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-neutral-500">
          Already have an account? <Link href="/login" className="font-medium text-neutral-900 underline">Log in</Link>
        </p>
      </div>
    </main>
  );
}

const inputCls =
  "w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none transition focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/10";

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  );
}
