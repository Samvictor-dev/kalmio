import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Building03Icon,
  Calendar01Icon,
  CheckmarkCircle02Icon,
  FolderLibraryIcon,
  Target01Icon,
  UserGroupIcon,
  WorkflowCircle01Icon,
} from "@hugeicons/core-free-icons";
import { LandingNavigation } from "@/components/landing-navigation";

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

export default function LandingPage() {
  return (
    <>
      <LandingNavigation />
      <main className="landing-page min-h-screen overflow-x-clip bg-background text-foreground">
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 pb-20 pt-12 sm:px-10 sm:pb-28 sm:pt-20 lg:grid-cols-[1fr_0.95fr] lg:gap-16 lg:px-12 lg:pb-32 lg:pt-24">
        <div className="relative z-10">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#dce6df] bg-white/70 px-3.5 py-2 text-xs font-semibold tracking-wide text-[#37644f]">
            <span className="size-1.5 rounded-full bg-[#6e9a76]" />
            A clearer way to work together
          </p>
          <h1 className="max-w-2xl text-5xl font-medium leading-[1.08] tracking-[-0.055em] sm:text-6xl lg:text-[4.5rem]">
            Bring your work
            <br />
            into <span className="font-serif italic text-[#61836a]">focus.</span>
          </h1>
          <p className="mt-7 max-w-lg text-base leading-7 text-[#68736d] sm:text-lg sm:leading-8">
            Projects, people, and the teams behind them — all in one calm,
            considered workspace. Less scattered. More in sync.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/signup"
              className="inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_8px_24px_rgba(24,61,50,0.16)] transition hover:-translate-y-0.5 hover:bg-primary/90"
            >
              Create your workspace
              <span aria-hidden="true">→</span>
            </Link>
            <span className="text-sm text-[#838b85]">Set up in just a few minutes</span>
          </div>
          <div className="mt-12 flex items-center gap-3 text-xs font-medium text-[#77817a]">
            <div className="flex -space-x-2" aria-hidden="true">
              <span className="flex size-8 items-center justify-center rounded-full border-2 border-[#faf9f6] bg-[#d5e0d1] text-[10px] text-[#32533d]">J</span>
              <span className="flex size-8 items-center justify-center rounded-full border-2 border-[#faf9f6] bg-[#ead9ca] text-[10px] text-[#785c48]">M</span>
              <span className="flex size-8 items-center justify-center rounded-full border-2 border-[#faf9f6] bg-[#d9dce9] text-[10px] text-[#4f567a]">A</span>
            </div>
            Made for the people doing the work
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[570px] lg:mr-0">
          <div className="absolute -right-8 -top-10 size-44 rounded-full bg-[#e6ecdf] blur-3xl sm:-right-12 sm:-top-14 sm:size-64" />
          <div className="absolute -bottom-12 -left-10 size-40 rounded-full bg-[#efe5d9] blur-3xl sm:size-56" />
          <div className="relative rotate-[-1.5deg] rounded-[26px] border border-[#e7e8e1] bg-white p-3 shadow-[0_28px_90px_rgba(44,59,48,0.12)] sm:p-5">
            <div className="flex items-center justify-between border-b border-[#eff0eb] px-2 pb-4 sm:px-3">
              <div>
                <p className="text-[11px] font-medium text-[#919a92]">YOUR WORKSPACE</p>
                <p className="mt-1 text-sm font-semibold">Monday, 14 October</p>
              </div>
              <div className="flex size-9 items-center justify-center rounded-full bg-[#e7eee5] text-xs font-semibold text-[#41614b]">JD</div>
            </div>
            <div className="grid grid-cols-3 gap-2.5 py-4 sm:gap-3 sm:py-5">
              {[
                { label: "Projects", value: "08", tone: "bg-[#f3f5ef]" },
                { label: "Team members", value: "24", tone: "bg-[#f5f1eb]" },
                { label: "In progress", value: "05", tone: "bg-[#eef2f5]" },
              ].map((stat) => (
                <div key={stat.label} className={`rounded-2xl ${stat.tone} p-3 sm:p-4`}>
                  <p className="text-[10px] text-[#818a81] sm:text-xs">{stat.label}</p>
                  <p className="mt-1 text-xl font-semibold tracking-tight sm:mt-2 sm:text-2xl">{stat.value}</p>
                </div>
              ))}
            </div>
            <div className="rounded-2xl border border-[#eff0eb] p-4 sm:p-5">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold">Your projects</p>
                  <p className="mt-0.5 text-xs text-[#8a938c]">A little progress, every day</p>
                </div>
                <span className="rounded-full bg-[#f2f4ef] px-3 py-1.5 text-[10px] font-medium text-[#687b67]">This month</span>
              </div>
              <div className="space-y-4">
                {[
                  { name: "Brand refresh", detail: "Design · 6 phases", progress: "w-[72%]", color: "bg-[#729174]", initials: "D", badge: "bg-[#e6eee4] text-[#4f7053]" },
                  { name: "Client portal", detail: "Product · 4 phases", progress: "w-[48%]", color: "bg-[#c39b72]", initials: "P", badge: "bg-[#f3eae0] text-[#8f6e4c]" },
                  { name: "Q4 planning", detail: "Operations · 3 phases", progress: "w-[86%]", color: "bg-[#8793af]", initials: "O", badge: "bg-[#e9ebf2] text-[#626e8a]" },
                ].map((project) => (
                  <div key={project.name} className="flex items-center gap-3">
                    <span className={`flex size-9 shrink-0 items-center justify-center rounded-xl text-xs font-semibold ${project.badge}`}>
                      {project.initials}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-xs font-semibold sm:text-sm">{project.name}</p>
                        <span className="text-[10px] text-[#8a938c]">Active</span>
                      </div>
                      <p className="mt-0.5 text-[10px] text-[#929a93]">{project.detail}</p>
                      <div className="mt-2 h-1 overflow-hidden rounded-full bg-[#f0f1ed]">
                        <div className={`h-full rounded-full ${project.progress} ${project.color}`} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between rounded-2xl bg-primary px-4 py-3.5 text-primary-foreground sm:px-5">
              <div>
                <p className="text-xs font-medium text-primary-foreground/70">A good week starts here</p>
                <p className="mt-0.5 text-sm font-semibold">Everything in its place.</p>
              </div>
              <span aria-hidden="true" className="flex size-8 items-center justify-center rounded-full bg-primary-foreground/10">↗</span>
            </div>
          </div>
          <div className="absolute -right-3 top-1/4 hidden items-center gap-2 rounded-2xl border border-[#e9ebe5] bg-white px-4 py-3 shadow-lg sm:flex">
            <span className="flex size-8 items-center justify-center rounded-full bg-[#e8f0e5] text-sm text-[#5b795c]">✓</span>
            <div>
              <p className="text-xs font-semibold">Nice momentum</p>
              <p className="text-[10px] text-[#929a93]">3 phases completed</p>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="border-t border-[#e9e9e2] bg-white/60">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 sm:py-20 lg:px-12">
          <div className="mb-10 flex flex-col gap-3 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#718a72]">One workspace, all together</p>
              <h2 className="mt-3 max-w-lg text-3xl font-medium tracking-[-0.04em] sm:text-4xl">Make room for the work that matters.</h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-[#77817a]">
              A simple home for the moving parts of your organisation — without adding more noise.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {features.map((feature) => (
              <article key={feature.title} className="rounded-2xl border border-[#e9eae4] bg-white p-6 sm:p-7">
                <span className="flex size-11 items-center justify-center rounded-2xl bg-[#e9f0e7] text-[#315d48]">
                  <HugeiconsIcon icon={feature.icon} size={23} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <h3 className="mt-7 text-lg font-semibold tracking-tight">{feature.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#77817a]">{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="bg-background">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 sm:py-24 lg:px-12">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">A simpler rhythm</p>
            <h2 className="mt-3 text-3xl font-medium tracking-[-0.04em] sm:text-4xl">From first plan to finished work.</h2>
            <p className="mt-4 text-sm leading-6 text-muted-foreground sm:text-base">
              Give everyone a shared view of what matters, who is involved, and what comes next.
            </p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {[
              { icon: Calendar01Icon, title: "Set a clear direction", text: "Gather your projects, goals, and timelines in one place." },
              { icon: UserGroupIcon, title: "Bring people together", text: "Connect your team and departments to the work they support." },
              { icon: CheckmarkCircle02Icon, title: "Keep progress visible", text: "Break projects into phases and make the next step easy to spot." },
            ].map((step) => (
              <article key={step.title} className="rounded-3xl border border-border bg-card p-6 sm:p-7">
                <span className="flex size-11 items-center justify-center rounded-2xl bg-secondary text-primary">
                  <HugeiconsIcon icon={step.icon} size={23} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-lg font-semibold tracking-tight">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card/60">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 sm:px-10 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-12">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">A workspace for real people</p>
            <h2 className="mt-3 text-3xl font-medium tracking-[-0.04em] sm:text-4xl">Good work feels better when everyone is in sync.</h2>
            <p className="mt-5 text-sm leading-7 text-muted-foreground sm:text-base">
              Kalmio gives teams a calm place to plan together, share responsibility, and celebrate steady progress.
            </p>
            <ul className="mt-7 space-y-3">
              {["Know what is moving and what needs attention", "See the people and departments behind each project", "Keep plans simple enough for everyone to follow"].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-foreground">
                  <HugeiconsIcon icon={CheckmarkCircle02Icon} size={19} strokeWidth={1.8} aria-hidden="true" className="mt-0.5 shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/signup" className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90">
              Bring your team together
              <HugeiconsIcon icon={WorkflowCircle01Icon} size={18} aria-hidden="true" />
            </Link>
          </div>
          <div
            className="relative h-[340px] overflow-hidden rounded-[2rem] bg-secondary sm:h-[440px]"
          >
            <Image
              src="/people-collaborating.webp"
              alt="Teammates sharing ideas around a table"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 rounded-2xl border border-white/20 bg-white/90 px-4 py-3 shadow-lg backdrop-blur sm:bottom-6 sm:left-6">
              <p className="text-xs font-semibold text-[#183d32]">Better, together</p>
              <p className="mt-0.5 text-[11px] text-[#68736d]">One team, one shared direction.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 sm:px-10 sm:py-20 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 rounded-[2rem] bg-primary px-7 py-9 text-primary-foreground sm:px-10 sm:py-12 lg:flex-row lg:items-center lg:px-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] opacity-75">Start with a clearer view</p>
            <h2 className="mt-3 text-3xl font-medium tracking-[-0.04em] sm:text-4xl">Make room for your team’s best work.</h2>
            <p className="mt-3 max-w-xl text-sm leading-6 opacity-80">Bring your projects, people, and plans into one calm workspace.</p>
          </div>
          <Link href="/signup" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#183d32] transition hover:bg-white/90">
            Create your workspace
            <HugeiconsIcon icon={Target01Icon} size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <footer className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-6 text-xs text-[#8b948d] sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-12">
        <Link href="/" className="font-semibold tracking-tight text-[#526258]">Kalmio by Sam Victor</Link>
        <p>Thoughtful project management for teams that care about the details.</p>
        <a href="https://unsplash.com/photos/group-of-people-using-laptop-computer-QckxruozjRg" className="transition hover:text-foreground">
          Photo by Annie Spratt / Unsplash
        </a>
      </footer>
      </main>
    </>
  );
}
