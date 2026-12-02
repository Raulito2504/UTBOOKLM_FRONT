"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Open / closed state for a panel that opens from a trigger button. It closes on Escape (focus goes back to
 * the trigger) and on a press outside both the trigger and the panel, which may live in different places of
 * the tree (a menu panel renders outside the glass pill that holds its trigger).
 */
export function useDisclosure() {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen((open) => !open), []);

  useEffect(() => {
    if (!isOpen) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      close();
      triggerRef.current?.focus();
    }

    function closeOnOutsidePress(event: PointerEvent) {
      const target = event.target as Node;
      const isInside = triggerRef.current?.contains(target) || panelRef.current?.contains(target);
      if (!isInside) close();
    }

    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutsidePress);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutsidePress);
    };
  }, [isOpen, close]);

  return { isOpen, toggle, close, triggerRef, panelRef };
}
