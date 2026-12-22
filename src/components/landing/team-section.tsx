import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CheckmarkCircle02Icon,
  WorkflowCircle01Icon,
} from "@hugeicons/core-free-icons";

const teamBenefits = [
  "Know what is moving and what needs attention",
  "See the people and departments behind each project",
  "Keep plans simple enough for everyone to follow",
];

export function TeamSection() {
  return (
    <section className="border-y border-border bg-card/60">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 sm:px-10 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-12">

        <div className="landing-reveal landing-team-image relative h-[340px] overflow-hidden rounded-[2rem] bg-secondary sm:h-[440px]">
          <Image
            src="/people-collaborating.webp"
            alt="Teammates sharing ideas around a table"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="landing-team-photo object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
          <div className="absolute bottom-5 left-5 rounded-2xl border border-white/20 bg-white/90 px-4 py-3 shadow-lg backdrop-blur sm:bottom-6 sm:left-6">
            <p className="text-xs font-semibold text-[#183d32]">Better, together</p>
            <p className="mt-0.5 text-[11px] text-[#68736d]">One team, one shared direction.</p>
          </div>
        </div>

        <div className="landing-reveal landing-reveal-delay-1 max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            A workspace for real people
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-[-0.04em] sm:text-4xl">
            Good work feels better when everyone is in sync.
          </h2>
          <p className="mt-5 text-sm leading-7 text-muted-foreground sm:text-base">
            Kalmio gives teams a calm place to plan together, share responsibility, and celebrate
            steady progress.
          </p>
          <ul className="mt-7 space-y-3">
            {teamBenefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-3 text-sm text-foreground">
                <HugeiconsIcon
                  icon={CheckmarkCircle02Icon}
                  size={19}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-primary"
                />
                {benefit}
              </li>
            ))}
          </ul>
          <Link
            href="/signup"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
          >
            Bring your team together
            <HugeiconsIcon icon={WorkflowCircle01Icon} size={18} aria-hidden="true" />
          </Link>
        </div>

      </div>
    </section>
  );
}
