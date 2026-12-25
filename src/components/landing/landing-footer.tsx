import Link from "next/link";

export function LandingFooter() {
  return (
    <footer className="landing-reveal mx-auto flex max-w-7xl flex-col gap-3 px-6 py-6 text-xs text-[#8b948d] sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-12">
      <Link href="/" className="font-semibold tracking-tight text-[#526258]">
        Kalmio by Sam Victor
      </Link>
      <p>Thoughtful project management for teams that care about real progress and speed.</p>
      <a
        href="https://unsplash.com/photos/group-of-people-using-laptop-computer-QckxruozjRg"
        className="transition hover:text-foreground"
      >
        Photo by Annie Spratt / Unsplash
      </a>
    </footer>
  );
}
