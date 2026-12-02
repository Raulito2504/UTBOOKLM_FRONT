"use client";

import { useRouter } from "next/navigation";
import { createNotebook } from "@/src/features/notebooks/api/service";
import { notebookTitleFrom } from "@/src/features/notebooks/sources";
import type { NotebookDocument } from "@/src/features/notebooks/types";
import { SourcePickerDialog } from "./source-picker-dialog";

/**
 * `/rag?new=1`: a notebook starts from its sources. It is named after the first chosen document and opens at once,
 * even while an uploaded source is still processing.
 */
export function CreateNotebookDialog({ isOpen }: { isOpen: boolean }) {
  const router = useRouter();

  async function createFrom(chosen: NotebookDocument[]) {
    const notebook = await createNotebook({ title: notebookTitleFrom(chosen[0]), document_ids: chosen.map((document) => document.id) });
    router.push(`/rag?chat=${notebook.id}`);
  }

  return (
    <SourcePickerDialog
      isOpen={isOpen}
      onClose={() => router.replace("/rag")}
      confirmLabel="Crear cuaderno"
      busyLabel="Creando…"
      failureMessage="No se pudo crear el cuaderno. Intenta de nuevo."
      onConfirm={createFrom}
    />
  );
}
