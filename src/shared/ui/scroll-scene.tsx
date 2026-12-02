"use client";

import { type ReactNode, type RefObject, useEffect, useRef } from "react";

type SceneKind = "pinned" | "cover";

interface ScrollSceneProps {
  kind: SceneKind;
  children: ReactNode;
  className?: string;
}

/**
 * A container that publishes --scene-progress (0 to 1) to the scene parts inside it. CSS drives the progress
 * with a scroll timeline (motion.css); where the browser has no scroll timelines, the fallback below writes
 * the same progress from the scroll position.
 */
export function ScrollScene({ kind, children, className = "" }: ScrollSceneProps) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollProgressFallback(ref, kind);
  return (
    <div ref={ref} className={`scroll-scene-${kind} ${className}`}>
      {children}
    </div>
  );
}

/**
 * Publishes --scene-scroll while the scene is on screen, over the same range as the CSS timeline (read from
 * --scene-start / --scene-end). An IntersectionObserver attaches the scroll listener only while the scene is
 * visible.
 */
function useScrollProgressFallback(ref: RefObject<HTMLDivElement | null>, kind: SceneKind) {
  useEffect(() => {
    const scene = ref.current;
    if (!scene || CSS.supports("animation-timeline: view()")) return;

    const publishProgress = () => scene.style.setProperty("--scene-scroll", String(sceneProgressOf(scene, kind)));
    const onScroll = () => requestAnimationFrame(publishProgress);

    const observer = new IntersectionObserver(([entry]) => {
      publishProgress();
      if (entry.isIntersecting) globalThis.addEventListener("scroll", onScroll, { passive: true });
      else globalThis.removeEventListener("scroll", onScroll);
    });
    observer.observe(scene);

    return () => {
      observer.disconnect();
      globalThis.removeEventListener("scroll", onScroll);
    };
  }, [ref, kind]);
}

function sceneProgressOf(scene: HTMLElement, kind: SceneKind): number {
  const rawProgress = kind === "pinned" ? containProgress(scene) : coverProgress(scene);
  const { start, end } = sceneRangeOf(scene);
  return clampToUnit((rawProgress - start) / (end - start));
}

/** 0 when the scene's top meets the viewport's top, 1 when its bottom meets the viewport's bottom. */
function containProgress(scene: HTMLElement): number {
  const { top, height } = scene.getBoundingClientRect();
  const scrollableDistance = height - globalThis.innerHeight;
  if (scrollableDistance <= 0) return 1;
  return clampToUnit(-top / scrollableDistance);
}

/** 0 when the scene's top enters the viewport's bottom, 1 when its bottom leaves the viewport's top. */
function coverProgress(scene: HTMLElement): number {
  const { top, height } = scene.getBoundingClientRect();
  return clampToUnit((globalThis.innerHeight - top) / (globalThis.innerHeight + height));
}

function sceneRangeOf(scene: HTMLElement): { start: number; end: number } {
  const style = getComputedStyle(scene);
  return {
    start: Number.parseFloat(style.getPropertyValue("--scene-start")),
    end: Number.parseFloat(style.getPropertyValue("--scene-end")),
  };
}

function clampToUnit(value: number): number {
  return Math.min(Math.max(value, 0), 1);
}
