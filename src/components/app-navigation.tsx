"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Building03Icon,
  DashboardSquare01Icon,
  Folder01Icon,
  Settings01Icon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons";

const links = [
  { href: "/dashboard", label: "Overview", icon: DashboardSquare01Icon },
  { href: "/projects", label: "Projects", icon: Folder01Icon },
  { href: "/staff", label: "Team", icon: UserGroupIcon },
  { href: "/departments", label: "Departments", icon: Building03Icon },
  { href: "/settings", label: "Settings", icon: Settings01Icon },
];

export function AppNavigation({ mobile = false }: { mobile?: boolean }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Main navigation" className={`flex gap-2 ${mobile ? "overflow-x-auto p-2" : "flex-1 flex-col p-3"}`}>
      {links.map(({ href, label, icon }) => {
        const active = pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`flex items-center rounded-xl px-3 py-2.5 text-sm font-medium transition ${mobile ? "shrink-0 gap-1.5 px-3 py-2" : "gap-3"} ${active ? "bg-accent text-accent-foreground shadow-sm" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}
          >
            <HugeiconsIcon
              icon={icon}
              size={20}
              strokeWidth={1.7}
              aria-hidden="true"
              className="shrink-0 opacity-85"
            />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
