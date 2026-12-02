import { ClosingSection } from "@/src/features/landing/components/closing-section";
import { FaqSection } from "@/src/features/landing/components/faq-section";
import { ProductStory } from "@/src/features/landing/components/product-story";
import { RoomsSection } from "@/src/features/landing/components/rooms-section";
import { SiteFooter } from "@/src/features/landing/components/site-footer";
import { SiteHeader } from "@/src/features/landing/components/site-header";
import { StreakSection } from "@/src/features/landing/components/streak-section";
import { StudyToolsSection } from "@/src/features/landing/components/study-tools-section";
import { TrustSection } from "@/src/features/landing/components/trust-section";
import { GlassWorld } from "@/src/shared/layout/glass-world";

export default function LandingPage() {
  return (
    <GlassWorld>
      <SiteHeader />
      <main>
        <ProductStory />
        <StudyToolsSection />
        <StreakSection />
        <RoomsSection />
        <TrustSection />
        <FaqSection />
        <ClosingSection />
      </main>
      <SiteFooter />
    </GlassWorld>
  );
}
