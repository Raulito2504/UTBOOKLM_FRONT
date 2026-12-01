"use client";

import { type ReactNode, type RefObject, useEffect, useRef } from "react";

/**
 * The scroll story's container. CSS drives its progress with a scroll timeline; where the browser has no
 * scroll timelines, the fallback below writes the same progress from the scroll position.
 */
export function StoryTimeline({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollProgressFallback(ref);
  return (
    <div ref={ref} className={`story-timeline ${className}`}>
      {children}
    </div>
  );
}

/**
 * Publishes --story-scroll (0 to 1) while the story is on screen: 0 when its top meets the viewport's top,
 * 1 when its bottom meets the viewport's bottom, the same range as the CSS `contain` timeline. An
 * IntersectionObserver attaches the scroll listener only while the story is visible.
 */
function useScrollProgressFallback(ref: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const story = ref.current;
    if (!story || CSS.supports("animation-timeline: view()")) return;

    const publishProgress = () => story.style.setProperty("--story-scroll", String(scrollProgressOf(story)));
    const onScroll = () => requestAnimationFrame(publishProgress);

    const observer = new IntersectionObserver(([entry]) => {
      publishProgress();
      if (entry.isIntersecting) globalThis.addEventListener("scroll", onScroll, { passive: true });
      else globalThis.removeEventListener("scroll", onScroll);
    });
    observer.observe(story);

    return () => {
      observer.disconnect();
      globalThis.removeEventListener("scroll", onScroll);
    };
  }, [ref]);
}

function scrollProgressOf(element: HTMLElement): number {
  const { top, height } = element.getBoundingClientRect();
  const scrollableDistance = height - globalThis.innerHeight;
  if (scrollableDistance <= 0) return 1;
  return Math.min(Math.max(-top / scrollableDistance, 0), 1);
}
