import { type RefObject, useEffect, useState } from "react";

interface ElementSize {
  width: number;
  height: number;
}

/** Tracks the rendered size of `ref`'s element so callers can react to resizes. */
export function useElementSize(ref: RefObject<HTMLElement | null>): ElementSize {
  const [size, setSize] = useState<ElementSize>({ width: 0, height: 0 });

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new ResizeObserver(([entry]) =>
      setSize({
        width: entry.contentRect.width,
        height: entry.contentRect.height,
      }),
    );
    observer.observe(element);

    return () => observer.disconnect();
  }, [ref]);

  return size;
}
