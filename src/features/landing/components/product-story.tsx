import { ScrollScene } from "@/src/shared/ui/scroll-scene";
import { AnswerSheet } from "./answer-sheet";
import { Atmosphere } from "./atmosphere";
import { HeroSection } from "./hero-section";
import { PhoneMockup } from "./phone-mockup";
import { RecentDocuments } from "./recent-documents";
import { StorySteps } from "./story-steps";

/**
 * Hero and scroll story share one phone. Mobile stacks hero, phone, steps. Desktop pins the phone in the
 * right column for the whole story while the hero and the steps scroll past on the left.
 */
export function ProductStory() {
  return (
    <div className="relative isolate">
      <Atmosphere />
      <ScrollScene kind="pinned" className="mx-auto grid max-w-6xl gap-16 px-6 pb-24 pt-36 lg:grid-cols-2 lg:gap-y-0 lg:pb-0 lg:pt-0">
        <HeroSection className="lg:col-start-1 lg:row-start-1 lg:min-h-svh" />
        <PinnedPhone />
        <StorySteps className="lg:col-start-1 lg:row-start-2" />
      </ScrollScene>
    </div>
  );
}

function PinnedPhone() {
  return (
    <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
      <figure className="motion-rise flex flex-col items-center justify-center gap-4 lg:sticky lg:top-0 lg:h-svh">
        <PhoneMockup className="w-72 sm:w-80">
          <RecentDocuments />
          <AnswerSheet />
        </PhoneMockup>
        <figcaption className="font-data text-xs text-muted">Contenido de ejemplo</figcaption>
      </figure>
    </div>
  );
}
