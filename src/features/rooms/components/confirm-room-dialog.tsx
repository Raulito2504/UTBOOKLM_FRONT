import { Button } from "@/src/shared/ui/button";
import type { StudyRoom } from "@/src/features/rooms/types";
import { ModalDialog } from "./modal-dialog";

export type RoomConfirmationKind = "delete" | "leave" | "clear";

export interface RoomConfirmation {
  kind: RoomConfirmationKind;
  room: StudyRoom;
}

interface ConfirmRoomDialogProps {
  /** Action awaiting confirmation; the dialog is open while it is set. */
  confirmation: RoomConfirmation | null;
  busy: boolean;
  onConfirm: () => void;
  onDismiss: () => void;
}

const TITLE_ID = "confirm-room-title";

const confirmationCopy: Record<
  RoomConfirmationKind,
  {
    title: string;
    describe: (room: StudyRoom) => string;
    confirm: string;
    confirming: string;
  }
> = {
  delete: {
    title: "¿Eliminar la sala?",
    describe: (room) =>
      `Se eliminará «${room.name}» y sus miembros perderán el acceso. Esta acción no se puede deshacer.`,
    confirm: "Eliminar",
    confirming: "Eliminando...",
  },
  leave: {
    title: "¿Salir de la sala?",
    describe: (room) =>
      `Dejarás de ser miembro de «${room.name}». Si es privada, necesitarás que te inviten de nuevo.`,
    confirm: "Salir",
    confirming: "Saliendo...",
  },
  clear: {
    title: "¿Limpiar la pizarra?",
    describe: () => "Se borrarán todos los trazos para todos los miembros.",
    confirm: "Limpiar",
    confirming: "Limpiando...",
  },
};

export function ConfirmRoomDialog({
  confirmation,
  busy,
  onConfirm,
  onDismiss,
}: ConfirmRoomDialogProps) {
  const copy = confirmation && confirmationCopy[confirmation.kind];

  return (
    <ModalDialog
      open={confirmation !== null}
      busy={busy}
      titleId={TITLE_ID}
      widthClass="max-w-md"
      onDismiss={onDismiss}
    >
      {confirmation && copy && (
        <>
          <h2 id={TITLE_ID} className="text-base font-semibold text-foreground">
            {copy.title}
          </h2>
          <p className="mt-2 text-sm text-muted">
            {copy.describe(confirmation.room)}
          </p>
          <div className="mt-6 flex justify-end gap-2">
            <Button variant="secondary" onClick={onDismiss} disabled={busy}>
              Cancelar
            </Button>
            <Button
              variant="ghost"
              className="text-error hover:bg-red-50"
              onClick={onConfirm}
              disabled={busy}
            >
              {busy ? copy.confirming : copy.confirm}
            </Button>
          </div>
        </>
      )}
    </ModalDialog>
  );
}
