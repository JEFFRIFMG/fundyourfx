import { SiteHeader } from "@/components/SiteHeader";
import { HeroSection } from "@/components/HeroSection";
import { StepsSection } from "@/components/StepsSection";
import { ProgramsSection } from "@/components/ProgramsSection";
import { TrustedSection } from "@/components/TrustedSection";
import { VideoTestimonialsSection } from "@/components/VideoTestimonialsSection";
import { InterviewsSection } from "@/components/InterviewsSection";
import { WhyUsSection } from "@/components/WhyUsSection";
import { ToolsSection } from "@/components/ToolsSection";
import { AboutSection } from "@/components/AboutSection";
import { StatsSection } from "@/components/StatsSection";
import { ComparisonSection } from "@/components/ComparisonSection";
import { OfferBanner } from "@/components/OfferBanner";
import { FundingPathSection } from "@/components/FundingPathSection";
import { TrustpilotSection } from "@/components/TrustpilotSection";
import { WhyLoveSection } from "@/components/WhyLoveSection";
import { PlatformSection } from "@/components/PlatformSection";
import { FaqSection } from "@/components/FaqSection";
import { JourneySection } from "@/components/JourneySection";
import { SiteFooter } from "@/components/SiteFooter";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-clip">
      <SiteHeader />
      <HeroSection />
      <StepsSection />
      <ProgramsSection />
      <TrustedSection />
      <VideoTestimonialsSection />
      <InterviewsSection />
      <WhyUsSection />
      <ToolsSection />
      <AboutSection />
      <StatsSection />
      <ComparisonSection />
      <OfferBanner />
      <FundingPathSection />
      <TrustpilotSection />
      <WhyLoveSection />
      <PlatformSection />
      <FaqSection />
      <JourneySection />
      <SiteFooter />
    </main>
  );
}
