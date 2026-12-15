"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { KalmioMark } from "@/components/kalmio-mark";
import { ThemeToggle } from "@/components/theme-toggle";

export function LandingNavigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updatePosition = () => setScrolled(window.scrollY > 48);
    updatePosition();
    window.addEventListener("scroll", updatePosition, { passive: true });
    return () => window.removeEventListener("scroll", updatePosition);
  }, []);

  return (
    <>
      <div aria-hidden="true" className={scrolled ? "h-20" : "hidden"} />
      <header
        className={`z-50 mx-auto flex items-center justify-between transition-[top,width,max-width,height,border-radius,background-color,box-shadow,transform] duration-300 ease-out motion-reduce:transition-none ${
          scrolled
            ? "fixed left-1/2 top-3 h-14 w-[calc(100%-1.5rem)] max-w-5xl -translate-x-1/2 rounded-2xl border border-border bg-card/90 px-3 shadow-lg backdrop-blur-xl sm:top-4 sm:h-16 sm:px-6"
            : "relative h-20 w-full max-w-7xl px-6 sm:px-10 lg:px-12"
        }`}
      >
        <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="Kalmio home">
          <KalmioMark className="size-9 shrink-0 drop-shadow-sm" />
          <span className={`text-xl font-semibold tracking-tight ${scrolled ? "max-sm:hidden" : ""}`}>
            kalmio
          </span>
        </Link>
        <nav className="flex items-center gap-1 sm:gap-3 lg:gap-8" aria-label="Main navigation">
          <ThemeToggle />
          <Link
            href="#features"
            className="hidden text-sm font-medium text-muted-foreground transition hover:text-foreground sm:inline"
          >
            What you can manage
          </Link>
          <Link
            href="/login"
            className="whitespace-nowrap rounded-full px-2 py-2.5 text-sm font-semibold transition hover:bg-accent sm:px-4"
          >
            Log in
          </Link>
          <Link
            href="/signup"
            className="whitespace-nowrap rounded-full bg-primary px-3 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 sm:px-5"
          >
            Get started
          </Link>
        </nav>
      </header>
    </>
  );
}
