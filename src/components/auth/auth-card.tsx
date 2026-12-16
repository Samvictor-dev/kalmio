import type { ReactNode } from "react";
import { BrandLink } from "@/components/brand-link";
import { ThemeToggle } from "@/components/theme-toggle";

type AuthCardProps = {
  title: string;
  description: string;
  children: ReactNode;
  footer: ReactNode;
};

export function AuthCard({ title, description, children, footer }: AuthCardProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-10">
      <div className="fixed right-5 top-5 z-50">
        <ThemeToggle />
      </div>
      <section className="w-full max-w-md rounded-2xl border border-border bg-card p-8 shadow-sm">
        <BrandLink />
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        <div className="mt-6">{children}</div>
        <div className="mt-4 text-center text-sm text-muted-foreground">{footer}</div>
      </section>
    </main>
  );
}
