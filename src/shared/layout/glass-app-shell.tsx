"use client";

import { usePathname } from "next/navigation";
import { AppNavbar } from "./app-navbar";

/** Screens that use the whole window (the notebook needs room for its three panes); the rest keep the 72rem column. */
const FULL_WIDTH_PATHS = new Set(["/rag"]);

/** The app frame in the glass world: the top navbar pill and the content column below it, always the same width. */
export function GlassAppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isFullWidth = FULL_WIDTH_PATHS.has(pathname);
  const columnWidth = isFullWidth ? "" : "max-w-6xl";

  return (
    <>
      <AppNavbar currentPath={pathname} isFullWidth={isFullWidth} />
      <main className={`mx-auto w-full ${columnWidth} px-4 pb-20 pt-28 sm:px-6 sm:pt-32`}>{children}</main>
    </>
  );
}
