import { LandingNavigation } from "@/components/landing/landing-navigation";
import { CallToActionSection } from "@/components/landing/call-to-action-section";
import { FeatureSection } from "@/components/landing/feature-section";
import { LandingFooter } from "@/components/landing/landing-footer";
import { LandingHero } from "@/components/landing/landing-hero";
import { TeamSection } from "@/components/landing/team-section";
import { WorkflowSection } from "@/components/landing/workflow-section";
import { PresentationSection } from "@/components/landing/presentation-section";
import { LandingScrollReveal } from "@/components/landing/landing-scroll-reveal";

export default function LandingPage() {
  return (
    <>
      <LandingNavigation />
      <main className="landing-page min-h-screen overflow-x-clip bg-background text-foreground">
        <LandingScrollReveal />
        <LandingHero />
        <FeatureSection />
        <TeamSection />
        <WorkflowSection />
        <PresentationSection />
        <CallToActionSection />
        <LandingFooter />
      </main>
    </>
  );
}
