"use client";

import { type SyntheticEvent, useEffect, useRef } from "react";
import { Button } from "@/src/components/ui/button";
import type { StudyRoom } from "@/src/types/rooms";

interface DeleteRoomDialogProps {
  /** Room awaiting confirmation; the dialog is open while it is set. */
  room: StudyRoom | null;
  deleting: boolean;
  onConfirm: () => void;
  onDismiss: () => void;
}

export function DeleteRoomDialog({
  room,
  deleting,
  onConfirm,
  onDismiss,
}: DeleteRoomDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (room && !dialog.open) dialog.showModal();
    if (!room && dialog.open) dialog.close();
  }, [room]);

  // Esc must not abandon a request that is already in flight.
  function handleCancel(event: SyntheticEvent<HTMLDialogElement>) {
    if (deleting) event.preventDefault();
  }

  return (
    <dialog
      ref={dialogRef}
      onCancel={handleCancel}
      onClose={onDismiss}
      aria-labelledby="delete-room-title"
      className="m-auto w-full max-w-md rounded-xl border border-border bg-card p-6 shadow-sm backdrop:bg-slate-900/40"
    >
      {room && (
        <>
          <h2
            id="delete-room-title"
            className="text-base font-semibold text-foreground"
          >
            ¿Eliminar la sala?
          </h2>
          <p className="mt-2 text-sm text-muted">
            Se eliminará «{room.name}» y sus miembros perderán el acceso. Esta
            acción no se puede deshacer.
          </p>
          <div className="mt-6 flex justify-end gap-2">
            <Button variant="secondary" onClick={onDismiss} disabled={deleting}>
              Cancelar
            </Button>
            <Button
              variant="ghost"
              className="text-error hover:bg-red-50"
              onClick={onConfirm}
              disabled={deleting}
            >
              {deleting ? "Eliminando..." : "Eliminar"}
            </Button>
          </div>
        </>
      )}
    </dialog>
  );
}
