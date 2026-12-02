"use client";

import { useRef, useState, type ChangeEvent } from "react";
import { useSourcePicker } from "@/src/features/notebooks/hooks/use-source-picker";
import { MAX_NOTEBOOK_SOURCES, UPLOADABLE_FILE_TYPES, pagesLabel } from "@/src/features/notebooks/sources";
import type { NotebookDocument } from "@/src/features/notebooks/types";
import { ActionButton } from "@/src/shared/ui/action-button";
import { Checkbox } from "@/src/shared/ui/checkbox";
import { FileTypeTag } from "@/src/shared/ui/file-type-tag";
import { FormAlert } from "@/src/shared/ui/form-alert";
import { DialogActions, GlassDialog } from "@/src/shared/ui/glass-dialog";
import { StatusDot } from "@/src/shared/ui/status-dot";
import { fileTypeOf } from "@/src/shared/utils/file-type";
import { countOf } from "@/src/shared/utils/plural";

interface SourcePickerDialogProps {
  isOpen: boolean;
  onClose: () => void;
  /** Documents already in the notebook. */
  excludedIds?: string[];
  confirmLabel: string;
  busyLabel: string;
  failureMessage: string;
  /** Receives the chosen documents in the order they were chosen; throws when the back refuses. */
  onConfirm: (chosen: NotebookDocument[]) => Promise<void>;
}

/**
 * "Elige tus fuentes": ready library documents to check, up to the notebook's free slots, and an upload that is
 * chosen at once (the notebook does not wait for it to finish indexing).
 */
export function SourcePickerDialog({ isOpen, onClose, ...pickerProps }: SourcePickerDialogProps) {
  const [isConfirming, setIsConfirming] = useState(false);

  return (
    <GlassDialog isOpen={isOpen} onClose={onClose} isBusy={isConfirming} labelledBy="source-picker-title" widthClassName="max-w-xl">
      {isOpen && <SourcePicker {...pickerProps} isConfirming={isConfirming} onConfirmingChange={setIsConfirming} />}
    </GlassDialog>
  );
}

interface SourcePickerProps extends Omit<SourcePickerDialogProps, "isOpen" | "onClose"> {
  isConfirming: boolean;
  onConfirmingChange: (isConfirming: boolean) => void;
}

/** Mounted only while the dialog is open, so each opening starts with a fresh library and no choice. */
function SourcePicker({ excludedIds = [], confirmLabel, busyLabel, failureMessage, onConfirm, isConfirming, onConfirmingChange }: SourcePickerProps) {
  const capacity = MAX_NOTEBOOK_SOURCES - excludedIds.length;
  const picker = useSourcePicker({ excludedIds, capacity });
  const [confirmFailed, setConfirmFailed] = useState(false);
  const isBusy = isConfirming || picker.uploadingName !== null;

  async function confirm() {
    onConfirmingChange(true);
    setConfirmFailed(false);
    try {
      await onConfirm(picker.chosen);
    } catch {
      setConfirmFailed(true);
    } finally {
      onConfirmingChange(false);
    }
  }

  return (
    <>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 id="source-picker-title" className="text-xl font-medium tracking-tight">
            Elige tus fuentes
          </h2>
          <p className="mt-2 text-sm text-muted">Hasta {countOf(capacity, "documento", "documentos")} de tu biblioteca, o sube un archivo nuevo.</p>
        </div>
        <UploadButton isUploading={picker.uploadingName !== null} isDisabled={isBusy || picker.isFull} onFile={picker.upload} />
      </div>
      {picker.uploadingName && <UploadingRow fileName={picker.uploadingName} />}
      <CandidateList picker={picker} isDisabled={isConfirming} />
      {picker.uploadError && (
        <div className="mt-4">
          <FormAlert>{picker.uploadError}</FormAlert>
        </div>
      )}
      {confirmFailed && (
        <div className="mt-4">
          <FormAlert>{failureMessage}</FormAlert>
        </div>
      )}
      <DialogActions>
        <p className="font-data text-xs text-muted sm:mr-auto">
          {picker.chosen.length} de {capacity}
        </p>
        <ActionButton type="submit" variant="outline" disabled={isConfirming}>
          Cancelar
        </ActionButton>
        <ActionButton disabled={isBusy || picker.chosen.length === 0} onClick={() => void confirm()}>
          {isConfirming ? busyLabel : confirmLabel}
        </ActionButton>
      </DialogActions>
    </>
  );
}

interface UploadButtonProps {
  isUploading: boolean;
  isDisabled: boolean;
  onFile: (file: File) => Promise<void>;
}

/** An outline pill that opens the file chooser; the native input stays hidden but keeps the accepted types. */
function UploadButton({ isUploading, isDisabled, onFile }: UploadButtonProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (file) void onFile(file);
  }

  return (
    <>
      <ActionButton variant="outline" size="sm" disabled={isDisabled} onClick={() => inputRef.current?.click()}>
        {isUploading ? "Subiendo…" : "Subir archivo"}
      </ActionButton>
      <input ref={inputRef} type="file" accept={UPLOADABLE_FILE_TYPES} onChange={handleFile} className="hidden" tabIndex={-1} aria-hidden="true" />
    </>
  );
}

function UploadingRow({ fileName }: { fileName: string }) {
  return (
    <p role="status" className="mt-5 flex items-center gap-2 text-sm text-muted">
      <StatusDot tone="pending" />
      <span className="truncate">Subiendo {fileName}…</span>
    </p>
  );
}

function CandidateList({ picker, isDisabled }: { picker: ReturnType<typeof useSourcePicker>; isDisabled: boolean }) {
  if (picker.libraryPhase === "loading") {
    return (
      <p role="status" className="mt-6 text-sm text-muted">
        Cargando tu biblioteca…
      </p>
    );
  }
  if (picker.libraryPhase === "failed") {
    return (
      <div className="mt-6">
        <FormAlert>No se pudo cargar tu biblioteca. Puedes subir un archivo o intentar más tarde.</FormAlert>
      </div>
    );
  }
  if (picker.candidates.length === 0) {
    return <p className="mt-6 text-sm text-muted">No hay documentos listos para agregar. Sube uno para empezar.</p>;
  }

  return (
    <ul aria-label="Documentos" className="mt-5 max-h-80 divide-y divide-glass-edge overflow-y-auto border-y border-glass-edge">
      {picker.candidates.map((document) => {
        const isChosen = picker.isChosen(document.id);
        return (
          <li key={document.id}>
            <Checkbox
              className="w-full py-3"
              checked={isChosen}
              disabled={isDisabled || (picker.isFull && !isChosen)}
              onChange={() => picker.toggle(document.id)}
              label={<CandidateLabel document={document} />}
            />
          </li>
        );
      })}
    </ul>
  );
}

function CandidateLabel({ document }: { document: NotebookDocument }) {
  const facts = document.status === "processing" ? "Procesando" : pagesLabel(document);

  return (
    <span className="flex min-w-0 flex-1 items-center gap-2">
      <FileTypeTag type={fileTypeOf(document.original_filename ?? document.title, document.mime_type)} />
      <span className="truncate text-foreground">{document.title}</span>
      {facts && <span className="ml-auto shrink-0 pl-3 font-data text-xs text-muted">{facts}</span>}
    </span>
  );
}
