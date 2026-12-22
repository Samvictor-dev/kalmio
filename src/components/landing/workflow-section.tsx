import { HugeiconsIcon } from "@hugeicons/react";
import {
  Calendar01Icon,
  CheckmarkCircle02Icon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons";

const workflowSteps = [
  {
    icon: Calendar01Icon,
    title: "Set a clear direction",
    text: "Gather your projects, goals, and timelines in one place.",
  },
  {
    icon: UserGroupIcon,
    title: "Bring people together",
    text: "Connect your team and departments to the work they support.",
  },
  {
    icon: CheckmarkCircle02Icon,
    title: "Keep progress visible",
    text: "Break projects into phases and make the next step easy to spot.",
  },
];

export function WorkflowSection() {
  return (
    <section id="how-it-works" className="bg-background">
      <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 sm:py-24 lg:px-12">
        <div className="landing-reveal mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            A simpler rhythm
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-[-0.04em] sm:text-4xl">
            From first plan to finished work.
          </h2>
          <p className="mt-4 text-sm leading-6 text-muted-foreground sm:text-base">
            Give everyone a shared view of what matters, who is involved, and what comes next.
          </p>
        </div>
        <div className="landing-reveal mt-12 grid gap-4 md:grid-cols-3">
          {workflowSteps.map((step) => (
            <article
              key={step.title}
              className="landing-card-lift rounded-3xl border border-border bg-card p-6 sm:p-7"
            >
              <span className="flex size-11 items-center justify-center rounded-2xl bg-secondary text-primary">
                <HugeiconsIcon
                  icon={step.icon}
                  size={23}
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
              </span>
              <h3 className="mt-6 text-lg font-semibold tracking-tight">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
