"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { renameNotebook } from "@/src/features/notebooks/api/service";
import type { ChatNotebook } from "@/src/features/notebooks/types";
import { FormAlert } from "@/src/shared/ui/form-alert";
import { ArrowLeftIcon } from "@/src/shared/ui/icons";
import { countOf } from "@/src/shared/utils/plural";
import { DeleteNotebookDialog } from "./delete-notebook-dialog";
import { NotebookMenu } from "./notebook-menu";
import { NotebookTitle } from "./notebook-title";

interface NotebookHeaderProps {
  notebook: ChatNotebook;
  onNotebookChange: (notebook: ChatNotebook) => void;
  /** The last answer's time in this visit; the chip shows once there is one. */
  lastAnswerSeconds: number | null;
}

/** The back answers with Gemini but does not report the model, so the chip names the provider. */
const ANSWER_MODEL_LABEL = "Gemini";

/** The conversation pane's head: the way back, the title (renamed in place), its menu and the notebook's facts. */
export function NotebookHeader({ notebook, onNotebookChange, lastAnswerSeconds }: NotebookHeaderProps) {
  const router = useRouter();
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [renameFailed, setRenameFailed] = useState(false);

  async function saveTitle(draft: string) {
    setIsEditingTitle(false);
    const title = draft.trim();
    if (!title || title === notebook.title) return;

    setRenameFailed(false);
    onNotebookChange({ ...notebook, title });
    try {
      onNotebookChange(await renameNotebook(notebook.id, title));
    } catch {
      onNotebookChange(notebook);
      setRenameFailed(true);
    }
  }

  return (
    <header className="border-b border-glass-edge pb-5">
      <BackToNotebooks />
      <div className="mt-4 flex items-start gap-2">
        <NotebookTitle
          title={notebook.title}
          isEditing={isEditingTitle}
          onStartEditing={() => setIsEditingTitle(true)}
          onSave={saveTitle}
          onCancel={() => setIsEditingTitle(false)}
        />
        <NotebookMenu triggerLabel="Opciones del cuaderno" onRename={() => setIsEditingTitle(true)} onDelete={() => setIsDeleteOpen(true)} />
      </div>
      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-2">
        <p className="text-sm text-muted">Chat privado · {countOf(notebook.document_ids.length, "fuente", "fuentes")}</p>
        {lastAnswerSeconds !== null && (
          <p className="rounded-full border border-glass-edge px-2.5 py-0.5 font-data text-xs text-muted">
            {ANSWER_MODEL_LABEL} · {lastAnswerSeconds.toFixed(1)} s
          </p>
        )}
      </div>
      {renameFailed && (
        <div className="mt-4">
          <FormAlert>No se pudo renombrar el cuaderno. Intenta de nuevo.</FormAlert>
        </div>
      )}
      <DeleteNotebookDialog
        notebook={notebook}
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onDeleted={() => router.replace("/rag")}
      />
    </header>
  );
}

function BackToNotebooks() {
  return (
    <Link href="/rag" className="inline-flex items-center gap-2 text-sm text-muted transition-colors duration-300 hover:text-foreground">
      <ArrowLeftIcon className="size-4" />
      Cuadernos
    </Link>
  );
}
