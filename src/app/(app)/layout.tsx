// src/app/(app)/layout.tsx
import { Suspense } from "react";
import { getSessionOrRedirect } from "@/server/session";
import { signOut } from "@/server/auth";
import { Toaster } from "sonner";
import { ThemeToggle } from "@/components/theme-toggle";
import { AppNavigation } from "@/components/app-navigation";
import { KalmioMark } from "@/components/kalmio-mark";

// This protected segment performs request-time session checks and may redirect.
export const instant = false;

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<AppLoading />}>
      <AuthenticatedAppLayout>{children}</AuthenticatedAppLayout>
    </Suspense>
  );
}

async function AuthenticatedAppLayout({ children }: { children: React.ReactNode }) {
  const { user } = await getSessionOrRedirect();

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <aside className="sticky top-0 flex h-screen w-64 shrink-0 flex-col border-r border-border bg-sidebar max-sm:hidden">
        <div className="flex h-[76px] items-center gap-3 border-b border-sidebar-border px-6">
          <KalmioMark className="size-9 shrink-0 drop-shadow-sm" />
          <div>
            <span className="block text-base font-semibold tracking-tight">Kalmio</span>
            <span className="block text-[11px] text-muted-foreground">Your calm workspace</span>
          </div>
        </div>
        <p className="px-6 pb-2 pt-6 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Workspace</p>
        <AppNavigation />
        <div className="m-3 rounded-2xl border border-sidebar-border bg-card/70 p-3">
          <div className="flex items-center gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-secondary-foreground">
              {(user.name ?? user.email ?? "U").slice(0, 1).toUpperCase()}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{user.name}</p>
              <p className="truncate text-xs text-muted-foreground">{user.email}</p>
            </div>
          </div>
          <form action={async () => { "use server"; await signOut(); }}>
            <button className="mt-3 w-full rounded-lg px-2 py-1.5 text-left text-xs font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground">
              Log out
            </button>
          </form>
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="flex h-[76px] items-center justify-between border-b border-border bg-background/85 px-5 backdrop-blur sm:px-8">
          <div className="sm:hidden">
            <span className="flex items-center gap-2 font-semibold tracking-tight">
              <KalmioMark className="size-7 shrink-0" />
              Kalmio
            </span>
          </div>
          <p className="hidden text-sm text-muted-foreground sm:block">A little more clarity, every day.</p>
          <div className="ml-auto flex items-center gap-3">
            <span className="hidden text-xs text-muted-foreground sm:inline">Your workspace</span>
            <ThemeToggle />
          </div>
        </header>
        <div className="border-b border-border sm:hidden">
          <AppNavigation mobile />
        </div>
        <main className="mx-auto w-full max-w-[1440px] p-5 sm:p-8 lg:p-10">{children}</main>
      </div>
      <Toaster richColors position="top-right" />
    </div>
  );
}

function AppLoading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <p className="text-sm text-muted-foreground">Loading your workspace…</p>
    </div>
  );
}
