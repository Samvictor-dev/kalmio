import { SuperAdminLoginForm } from "./superadmin-login-form";

export default function SuperAdminLoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-950 px-4">
      <section className="w-full max-w-md rounded-2xl border border-neutral-800 bg-neutral-900 p-8 text-white shadow-sm">
        <h1 className="text-2xl font-semibold tracking-tight">Platform administration</h1>
        <p className="mt-1 text-sm text-neutral-400">
          Sign in with a superadmin account.
        </p>
        <SuperAdminLoginForm />
      </section>
    </main>
  );
}
