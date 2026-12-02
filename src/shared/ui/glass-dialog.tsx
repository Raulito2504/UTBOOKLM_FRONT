"use client";

import { useEffect, useRef, type ReactNode, type SyntheticEvent } from "react";
import { Glass } from "./glass";

interface GlassDialogProps {
  isOpen: boolean;
  /** Called however the dialog closes: Escape, a close button, or `isOpen` turning false. */
  onClose: () => void;
  /** While a request runs, Escape does not close the dialog. */
  isBusy?: boolean;
  labelledBy: string;
  /** The dialog's width, a `max-w-*` class. */
  widthClassName?: string;
  children: ReactNode;
}

/**
 * A modal glass pane on the native `<dialog>` with `showModal()`: it sits in the top layer (so its blur sees the
 * page, not the pane that opened it), keeps focus inside, closes on Escape and returns focus to what opened it.
 * A Cancel button closes it natively from inside a `<form method="dialog">` (see DialogActions).
 */
export function GlassDialog({ isOpen, onClose, isBusy = false, labelledBy, widthClassName = "max-w-md", children }: GlassDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (isOpen && !dialog?.open) dialog?.showModal();
    if (!isOpen && dialog?.open) dialog.close();
  }, [isOpen]);

  function keepOpenWhileBusy(event: SyntheticEvent<HTMLDialogElement>) {
    if (isBusy) event.preventDefault();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={labelledBy}
      onClose={onClose}
      onCancel={keepOpenWhileBusy}
      className={`m-auto w-full bg-transparent px-4 text-foreground sm:px-0 backdrop:bg-background/70 ${widthClassName}`}
    >
      <Glass className="p-6 sm:p-8">{children}</Glass>
    </dialog>
  );
}

/**
 * The dialog's action row. It is a `<form method="dialog">`, so a submit button in it (Cancelar) closes the dialog
 * without script; the main action stays a plain button that runs its own request.
 */
export function DialogActions({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <form method="dialog" className={`mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-end ${className}`}>
      {children}
    </form>
  );
}
