"use client";

import {
  type ReactNode,
  type SyntheticEvent,
  useEffect,
  useRef,
} from "react";

interface ModalDialogProps {
  open: boolean;
  /** While a request is in flight, Esc must not close the dialog. */
  busy: boolean;
  titleId: string;
  /** Tailwind max-width class that sizes the dialog. */
  widthClass: string;
  onDismiss: () => void;
  children: ReactNode;
}

export function ModalDialog({
  open,
  busy,
  titleId,
  widthClass,
  onDismiss,
  children,
}: ModalDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  function handleCancel(event: SyntheticEvent<HTMLDialogElement>) {
    if (busy) event.preventDefault();
  }

  return (
    <dialog
      ref={dialogRef}
      onCancel={handleCancel}
      onClose={onDismiss}
      aria-labelledby={titleId}
      className={`m-auto max-h-[85vh] w-full overflow-y-auto rounded-xl border border-border bg-card p-6 shadow-sm backdrop:bg-slate-900/40 ${widthClass}`}
    >
      {children}
    </dialog>
  );
}
