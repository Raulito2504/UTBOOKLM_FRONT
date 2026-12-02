"use client";

import { type SubmitEvent, useId, useState } from "react";
import { renameNotebook } from "@/src/features/notebooks/api/service";
import type { NotebookCard } from "@/src/features/notebooks/types";
import { ActionButton } from "@/src/shared/ui/action-button";
import { FormAlert } from "@/src/shared/ui/form-alert";
import { DialogActions, GlassDialog } from "@/src/shared/ui/glass-dialog";
import { TextField } from "@/src/shared/ui/text-field";

type RenamePhase = "editing" | "saving" | "failed";

interface RenameNotebookDialogProps {
  notebook: NotebookCard;
  onClose: () => void;
  onRenamed: (renamed: NotebookCard) => void;
}

/**
 * Renames a notebook from its card. Mounted only while open, so each opening starts from the current title. The
 * dialog stays open while saving, so a failure shows next to the field the student can fix and retry. It closes
 * itself natively (focus goes back to the card's "⋯"), then `onClose` lets the caller unmount it.
 */
export function RenameNotebookDialog({ notebook, onClose, onRenamed }: RenameNotebookDialogProps) {
  const [draft, setDraft] = useState(notebook.title);
  const [phase, setPhase] = useState<RenamePhase>("editing");
  const [isOpen, setIsOpen] = useState(true);
  const formId = useId();
  const isSaving = phase === "saving";

  async function save(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const title = draft.trim();
    if (!title || title === notebook.title) {
      setIsOpen(false);
      return;
    }

    setPhase("saving");
    try {
      const renamed = await renameNotebook(notebook.id, title);
      onRenamed({ ...notebook, title: renamed.title, updated_at: renamed.updated_at });
      setIsOpen(false);
    } catch {
      setPhase("failed");
    }
  }

  return (
    <GlassDialog isOpen={isOpen} onClose={onClose} isBusy={isSaving} labelledBy={`${formId}-title`}>
      <h2 id={`${formId}-title`} className="text-xl font-medium tracking-tight">
        Editar título
      </h2>
      <form id={formId} onSubmit={(event) => void save(event)} className="mt-6">
        <TextField
          label="Título del cuaderno"
          name="title"
          id={`${formId}-field`}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onFocus={(event) => event.currentTarget.select()}
          required
          autoFocus
          disabled={isSaving}
        />
      </form>
      {phase === "failed" && (
        <div className="mt-5">
          <FormAlert>No se pudo cambiar el título. Intenta de nuevo.</FormAlert>
        </div>
      )}
      <DialogActions>
        <ActionButton type="submit" variant="outline" disabled={isSaving}>
          Cancelar
        </ActionButton>
        {/* Submits the title form above: the action row is its own `<form method="dialog">`, and forms cannot nest. */}
        <ActionButton type="submit" form={formId} disabled={isSaving}>
          {isSaving ? "Guardando…" : "Guardar"}
        </ActionButton>
      </DialogActions>
    </GlassDialog>
  );
}
