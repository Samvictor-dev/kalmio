import Link from "next/link";
import Image from "next/image";
import { WorkspacePreview } from "@/components/landing/workspace-preview";

export function LandingHero() {
  return (
    <section className="landing-reveal mx-auto grid max-w-7xl items-center gap-14 px-6 pb-20 pt-12 sm:px-10 sm:pb-28 sm:pt-20 lg:grid-cols-[1fr_0.95fr] lg:gap-16 lg:px-12 lg:pb-32 lg:pt-24">
      <div className="relative z-10">
        <p className="landing-enter mb-6 inline-flex items-center gap-2 rounded-full border border-[#dce6df] bg-white/70 px-3.5 py-2 text-xs font-semibold tracking-wide text-[#37644f]">
          <span className="size-1.5 rounded-full bg-[#37644f]" />
          A clearer way to work together
        </p>
        <h1 className="landing-enter landing-enter-delay-1 max-w-2xl text-5xl font-medium leading-[1.08] tracking-[-0.055em] sm:text-6xl lg:text-[4.5rem]">
          Bring your work
          <br />
          into <span className="font-serif italic text-[#61836a]">focus.</span>
        </h1>
        <p className="landing-enter landing-enter-delay-2 mt-7 max-w-lg text-base leading-7 text-[#68736d] sm:text-lg sm:leading-8">
          Projects, people, and the teams behind them — all in one calm,
          considered workspace. Less scattered. More in sync.
        </p>
        <div className="landing-enter landing-enter-delay-3 mt-9 flex flex-wrap items-center gap-4">
          <Link
            href="/signup"
            className="inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_8px_24px_rgba(24,61,50,0.16)] transition hover:-translate-y-0.5 hover:bg-primary/90"
          >
            Create your workspace
            <span aria-hidden="true">→</span>
          </Link>
          <span className="text-sm text-[#838b85]">Set up in just a few minutes</span>
        </div>
        <div className="landing-enter landing-enter-delay-4 mt-12 flex items-center gap-3 text-xs font-medium text-[#77817a]">
          <div className="flex -space-x-2" aria-hidden="true">
            <Image src="/team-avatar-1.jpg" alt="" width={32} height={32} className="size-8 rounded-full border-2 border-[#faf9f6] object-cover" />
            <Image src="/team-avatar-2.jpg" alt="" width={32} height={32} className="size-8 rounded-full border-2 border-[#faf9f6] object-cover" />
            <Image src="/team-avatar-3.jpg" alt="" width={32} height={32} className="size-8 rounded-full border-2 border-[#faf9f6] object-cover" />
          </div>
          Made for the people doing the work
        </div>
      </div>
      <WorkspacePreview />
    </section>
  );
}
