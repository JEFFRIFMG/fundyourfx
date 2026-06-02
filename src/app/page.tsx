import { SiteHeader } from "@/components/SiteHeader";
import { HeroSection } from "@/components/HeroSection";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-clip">
      <SiteHeader />
      <HeroSection />
    </main>
  );
}
