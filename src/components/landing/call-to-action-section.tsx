import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Target01Icon } from "@hugeicons/core-free-icons";

export function CallToActionSection() {
  return (
    <section className="px-6 py-16 sm:px-10 sm:py-20 lg:px-12">
      <div className="landing-reveal mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 rounded-[2rem] bg-primary px-7 py-9 text-primary-foreground sm:px-10 sm:py-12 lg:flex-row lg:items-center lg:px-14">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] opacity-75">
            Start with a clearer view
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-[-0.04em] sm:text-4xl">
            Make room for your team’s best work.
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-6 opacity-80">
            Bring your projects, people, and plans into one calm workspace.
          </p>
        </div>
        <Link
          href="/signup"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#183d32] transition hover:bg-white/90"
        >
          Create your workspace
          <HugeiconsIcon icon={Target01Icon} size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
