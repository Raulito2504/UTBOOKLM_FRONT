import { HeroSection } from "@/src/features/landing/components/hero-section";
import { SiteHeader } from "@/src/features/landing/components/site-header";

export default function LandingPage() {
  return (
    <div data-world="glass" className="min-h-svh overflow-x-clip">
      <SiteHeader />
      <main>
        <HeroSection />
      </main>
    </div>
  );
}
