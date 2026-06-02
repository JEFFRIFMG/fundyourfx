import { SiteHeader } from "@/components/SiteHeader";
import { HeroSection } from "@/components/HeroSection";
import { StepsSection } from "@/components/StepsSection";
import { ProgramsSection } from "@/components/ProgramsSection";
import { TrustedSection } from "@/components/TrustedSection";
import { VideoTestimonialsSection } from "@/components/VideoTestimonialsSection";
import { InterviewsSection } from "@/components/InterviewsSection";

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
    </main>
  );
}
