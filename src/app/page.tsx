import { ClosingSection } from "@/src/features/landing/components/closing-section";
import { ProductStory } from "@/src/features/landing/components/product-story";
import { RoomsSection } from "@/src/features/landing/components/rooms-section";
import { SiteFooter } from "@/src/features/landing/components/site-footer";
import { SiteHeader } from "@/src/features/landing/components/site-header";
import { StreakSection } from "@/src/features/landing/components/streak-section";
import { TrustSection } from "@/src/features/landing/components/trust-section";

export default function LandingPage() {
  return (
    <div data-world="glass" className="min-h-svh overflow-x-clip">
      <SiteHeader />
      <main>
        <ProductStory />
        <StreakSection />
        <RoomsSection />
        <TrustSection />
        <ClosingSection />
      </main>
      <SiteFooter />
    </div>
  );
}
