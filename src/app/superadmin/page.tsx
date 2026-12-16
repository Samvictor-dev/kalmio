import { signOut } from "@/server/auth";
import { getSuperAdminOrRedirect } from "@/server/session";

export const instant = false;

export default async function SuperAdminHome() {
  const admin = await getSuperAdminOrRedirect();

  return (
    <main className="min-h-screen bg-neutral-950 p-8 text-white">
      <div className="mx-auto max-w-4xl">
        <header className="flex items-center justify-between border-b border-neutral-800 pb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500">Kalmio platform</p>
            <h1 className="mt-2 text-2xl font-semibold">Superadmin</h1>
          </div>
          <form action={async () => { "use server"; await signOut({ redirectTo: "/superadmin/login" }); }}>
            <button className="rounded-lg border border-neutral-700 px-4 py-2 text-sm">Sign out</button>
          </form>
        </header>
        <section className="mt-8 rounded-xl border border-neutral-800 bg-neutral-900 p-6">
          <h2 className="font-medium">Signed in as {admin.name}</h2>
          <p className="mt-1 text-sm text-neutral-400">{admin.email}</p>
          <p className="mt-5 text-sm text-neutral-400">Platform administration access is isolated from organisation user accounts.</p>
        </section>
      </div>
    </main>
  );
}
