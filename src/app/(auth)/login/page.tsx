"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginInput } from "@/lib/validations/auth";
import { signIn } from "next-auth/react";
import { useTransition, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import { BrandLink } from "@/components/brand-link";


export default function LoginPage() {
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const router = useRouter();
  const { register, handleSubmit, formState: { errors } } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  });

  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-50 px-4">
      <div className="fixed right-5 top-5 z-50">
        <ThemeToggle />
      </div>
      <div className="w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm">
        <BrandLink />
        <h1 className="text-2xl font-semibold tracking-tight">Welcome back</h1>
        <p className="mt-1 text-sm text-neutral-500">Log in to your Kalmio workspace.</p>

        <form
          className="mt-6 space-y-4"
          onSubmit={handleSubmit((data) =>
            startTransition(async () => {
              setError(null);
              try {
                const res = await signIn("user-credentials", { ...data, redirect: false });
                if (res?.error) {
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
            })
          )}
        >
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Email</span>
            <input {...register("email")} type="email" className={inputCls} />
            {errors.email && <span className="mt-1 block text-xs text-red-600">{errors.email.message}</span>}
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Password</span>
            <input {...register("password")} type="password" autoComplete="current-password" className={inputCls} />
            {errors.password && <span className="mt-1 block text-xs text-red-600">{errors.password.message}</span>}
          </label>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            disabled={pending}
            className="w-full rounded-lg bg-primary py-2.5 text-sm font-medium text-primary-foreground transition hover:bg-primary/90 disabled:opacity-60"
          >
            {pending ? "Logging in…" : "Log in"}
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-neutral-500">
          No account? <Link href="/signup" className="font-medium text-neutral-900 underline">Create one</Link>
        </p>
      </div>
    </main>
  );
}

const inputCls =
  "w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none transition focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/10";
