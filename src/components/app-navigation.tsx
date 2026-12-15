"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/dashboard", label: "Overview", icon: "O" },
  { href: "/projects", label: "Projects", icon: "P" },
  { href: "/staff", label: "Team", icon: "T" },
  { href: "/departments", label: "Departments", icon: "D" },
];

export function AppNavigation({ mobile = false }: { mobile?: boolean }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Main navigation" className={`flex gap-1 ${mobile ? "overflow-x-auto p-2" : "flex-1 flex-col p-3"}`}>
      {links.map(({ href, label, icon }) => {
        const active = pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${mobile ? "shrink-0 px-3 py-2" : ""} ${active ? "bg-accent text-accent-foreground shadow-sm" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}
          >
            <span aria-hidden="true" className="flex size-6 items-center justify-center rounded-md bg-card/70 text-[10px] font-semibold opacity-85">{icon}</span>
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
