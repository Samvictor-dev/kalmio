import { HugeiconsIcon } from "@hugeicons/react";
import {
  Building03Icon,
  FolderLibraryIcon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons";

const features = [
  {
    icon: FolderLibraryIcon,
    title: "Projects with a clear path",
    description:
      "Keep every project and its phases visible, so the next step is always easy to find.",
  },
  {
    icon: UserGroupIcon,
    title: "People in the right place",
    description:
      "Bring your staff records together and see how your teams are organised.",
  },
  {
    icon: Building03Icon,
    title: "A structure that makes sense",
    description:
      "Create departments that reflect how your organisation actually works.",
  },
];

export function FeatureSection() {
  return (
    <section id="features" className="border-t border-[#e9e9e2] bg-white/60">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 sm:py-20 lg:px-12">
        <div className="landing-reveal mb-10 flex flex-col gap-3 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              One workspace, all together
            </p>
            <h2 className="mt-3 max-w-lg text-3xl font-medium tracking-[-0.04em] sm:text-4xl">
              Make room for the work that matters.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-[#77817a]">
            A simple home for the moving parts of your organisation — without adding more noise.
          </p>
        </div>
        <div className="landing-reveal grid gap-4 md:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="landing-card-lift rounded-2xl border border-[#e9eae4] bg-white p-6 sm:p-7"
            >
              <span className="flex size-11 items-center justify-center rounded-2xl bg-secondary text-primary">
                <HugeiconsIcon
                  icon={feature.icon}
                  size={23}
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
              </span>
              <h3 className="mt-7 text-lg font-semibold tracking-tight">{feature.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#77817a]">{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
