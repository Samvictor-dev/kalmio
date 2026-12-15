"use client";

import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginInput } from "@/lib/validations/auth";

export default function SuperAdminLoginPage() {
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const router = useRouter();
  const { register, handleSubmit, formState: { errors } } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  });

  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-950 px-4">
      <div className="w-full max-w-md rounded-2xl border border-neutral-800 bg-neutral-900 p-8 text-white shadow-sm">
        <h1 className="text-2xl font-semibold tracking-tight">Platform administration</h1>
        <p className="mt-1 text-sm text-neutral-400">Sign in with a superadmin account.</p>
        <form className="mt-6 space-y-4" onSubmit={handleSubmit((data) => startTransition(async () => {
          setError(null);
          try {
            const result = await signIn("superadmin-credentials", { ...data, redirect: false });
            if (result?.error) {
              setError("Invalid email or password");
              return;
            }
            router.replace("/superadmin");
            router.refresh();
          } catch {
            setError("Unable to sign in. Please try again.");
          }
        }))}>
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Email</span>
            <input {...register("email")} type="email" autoComplete="username" className={inputClass} />
            {errors.email && <span className="mt-1 block text-xs text-red-400">{errors.email.message}</span>}
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Password</span>
            <input {...register("password")} type="password" autoComplete="current-password" className={inputClass} />
            {errors.password && <span className="mt-1 block text-xs text-red-400">{errors.password.message}</span>}
          </label>
          {error && <p className="text-sm text-red-400">{error}</p>}
          <button disabled={pending} className="w-full rounded-lg bg-white py-2.5 text-sm font-medium text-neutral-950 disabled:opacity-60">
            {pending ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </div>
    </main>
  );
}

const inputClass = "w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-2 text-sm outline-none focus:border-white";
