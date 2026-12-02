"use client";

import { useState } from "react";
import { deleteNotebook } from "@/src/features/notebooks/api/service";
import type { ChatNotebook } from "@/src/features/notebooks/types";
import { ActionButton } from "@/src/shared/ui/action-button";
import { FormAlert } from "@/src/shared/ui/form-alert";
import { DialogActions, GlassDialog } from "@/src/shared/ui/glass-dialog";

type DeletePhase = "idle" | "deleting" | "failed";

interface DeleteNotebookDialogProps {
  notebook: Pick<ChatNotebook, "id" | "title">;
  isOpen: boolean;
  onClose: () => void;
  /** What follows a delete: the workspace leaves for the home, the home drops the card. */
  onDeleted: () => void;
}

/**
 * Confirms deleting a notebook. Generated decks and exams survive (the back sets their `notebook_id` to NULL).
 */
export function DeleteNotebookDialog({ notebook, isOpen, onClose, onDeleted }: DeleteNotebookDialogProps) {
  const [phase, setPhase] = useState<DeletePhase>("idle");
  const isDeleting = phase === "deleting";

  async function deleteForGood() {
    setPhase("deleting");
    try {
      await deleteNotebook(notebook.id);
      onDeleted();
    } catch {
      setPhase("failed");
    }
  }

  function handleClose() {
    setPhase("idle");
    onClose();
  }

  return (
    <GlassDialog isOpen={isOpen} onClose={handleClose} isBusy={isDeleting} labelledBy="delete-notebook-title">
      <h2 id="delete-notebook-title" className="text-xl font-medium tracking-tight text-balance">
        ¿Borrar “{notebook.title}”?
      </h2>
      <p className="mt-3 text-sm text-muted">Se borra la conversación. Tus flashcards y exámenes generados se quedan en Flashcards.</p>
      {phase === "failed" && (
        <div className="mt-5">
          <FormAlert>No se pudo borrar el cuaderno. Intenta de nuevo.</FormAlert>
        </div>
      )}
      <DialogActions>
        <ActionButton type="submit" variant="outline" disabled={isDeleting}>
          Cancelar
        </ActionButton>
        <ActionButton disabled={isDeleting} onClick={() => void deleteForGood()}>
          {isDeleting ? "Borrando…" : "Borrar cuaderno"}
        </ActionButton>
      </DialogActions>
    </GlassDialog>
  );
}
