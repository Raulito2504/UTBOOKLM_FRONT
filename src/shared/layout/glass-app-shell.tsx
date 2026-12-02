"use client";

import { usePathname } from "next/navigation";
import { AppNavbar } from "./app-navbar";

/** The app frame in the glass world: the top navbar pill and the content column below it. */
export function GlassAppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <>
      <AppNavbar currentPath={pathname} />
      <main className="mx-auto w-full max-w-6xl px-4 pb-20 pt-28 sm:px-6 sm:pt-32">{children}</main>
    </>
  );
}
