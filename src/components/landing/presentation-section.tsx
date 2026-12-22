import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  CheckmarkCircle02Icon,
  Clock01Icon,
} from "@hugeicons/core-free-icons";

const phases = [
  { name: "Project brief", detail: "Scope and goals", status: "Complete", complete: true },
  { name: "Design direction", detail: "In progress · 2 of 4 tasks", status: "In progress" },
  { name: "Team review", detail: "Up next · Starts 18 June", status: "Upcoming" },
];

export function PresentationSection() {
  return (
    <section className="border-y border-border bg-card/60">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 sm:px-10 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-12">
        <div className="landing-reveal max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            Progress, made visible
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-[-0.04em] sm:text-4xl">
            A clear plan from first step to finish.
          </h2>
          <p className="mt-5 text-sm leading-7 text-muted-foreground sm:text-base">
            Break big goals into manageable phases. See what’s complete, what’s underway, and
            what your team can focus on next.
          </p>
          <ul className="mt-7 space-y-3">
            {[
              "Give every project a simple, shared structure",
              "Keep milestones and ownership easy to follow",
              "Spot the next step without chasing updates",
            ].map((benefit) => (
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
            Plan your first project
            <HugeiconsIcon icon={ArrowRight01Icon} size={18} aria-hidden="true" />
          </Link>
        </div>

        <div
          aria-label="Example project phase progress"
          className="landing-reveal landing-reveal-delay-1 rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-7"
        >
          <div className="flex items-start justify-between gap-4 border-b border-border pb-5">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Website refresh
              </p>
              <h3 className="mt-1 text-lg font-semibold tracking-tight">Project phases</h3>
            </div>
            <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
              1 of 3 complete
            </span>
          </div>

          <ol className="mt-5 space-y-5">
            {phases.map((phase, index) => (
              <li key={phase.name} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <span
                    className={`flex size-8 shrink-0 items-center justify-center rounded-full ${
                      phase.complete
                        ? "bg-primary text-primary-foreground"
                        : "border border-border bg-background text-muted-foreground"
                    }`}
                  >
                    {phase.complete ? (
                      <HugeiconsIcon icon={CheckmarkCircle02Icon} size={18} aria-hidden="true" />
                    ) : (
                      <span className="text-xs font-semibold">{index + 1}</span>
                    )}
                  </span>
                  {index < phases.length - 1 && <span className="mt-1 min-h-5 w-px flex-1 bg-border" />}
                </div>
                <div className="min-w-0 flex-1 pb-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-medium">{phase.name}</p>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${
                        phase.complete
                          ? "bg-secondary text-secondary-foreground"
                          : phase.status === "In progress"
                            ? "bg-primary/10 text-primary"
                            : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {phase.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{phase.detail}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-6 flex items-center gap-2 rounded-2xl bg-muted/70 px-4 py-3 text-xs text-muted-foreground">
            <HugeiconsIcon icon={Clock01Icon} size={16} aria-hidden="true" />
            Keep the whole team aligned on what comes next.
          </div>
        </div>
      </div>
    </section>
  );
}
