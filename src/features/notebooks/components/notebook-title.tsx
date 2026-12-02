"use client";

import { useEffect, useRef, type KeyboardEvent } from "react";

/** The back accepts titles of 1 to 255 characters. */
const TITLE_MAX_LENGTH = 255;

interface NotebookTitleProps {
  title: string;
  isEditing: boolean;
  onStartEditing: () => void;
  onSave: (draft: string) => void;
  onCancel: () => void;
}

/** The notebook's title: a click turns it into a field; Enter or leaving the field saves, Escape cancels. */
export function NotebookTitle({ title, isEditing, onStartEditing, onSave, onCancel }: NotebookTitleProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const isClosedByKeyboard = useRef(false);

  useEffect(() => {
    if (isEditing || !isClosedByKeyboard.current) return;
    isClosedByKeyboard.current = false;
    buttonRef.current?.focus();
  }, [isEditing]);

  if (isEditing) {
    const markClosedByKeyboard = () => {
      isClosedByKeyboard.current = true;
    };
    return <TitleField title={title} onSave={onSave} onCancel={onCancel} onKeyboardClose={markClosedByKeyboard} />;
  }

  return (
    <h1 className="min-w-0 flex-1 text-2xl font-medium tracking-tight text-balance">
      <button
        ref={buttonRef}
        type="button"
        onClick={onStartEditing}
        aria-describedby="notebook-title-hint"
        className="-mx-2 rounded-2xl px-2 py-0.5 text-left transition-colors duration-300 hover:bg-glass-edge"
      >
        {title}
      </button>
      <span id="notebook-title-hint" className="sr-only">
        Renombrar
      </span>
    </h1>
  );
}

interface TitleFieldProps {
  title: string;
  onSave: (draft: string) => void;
  onCancel: () => void;
  /** Enter or Escape closed the field: focus goes back to the title, as it would not after a click elsewhere. */
  onKeyboardClose: () => void;
}

function TitleField({ title, onSave, onCancel, onKeyboardClose }: TitleFieldProps) {
  /** Enter and Escape unmount the field; this keeps the blur that may follow from saving a second time. */
  const isSettled = useRef(false);

  function settle(action: () => void) {
    if (isSettled.current) return;
    isSettled.current = true;
    action();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    const draft = event.currentTarget.value;
    if (event.key === "Enter") settle(() => closeByKeyboard(() => onSave(draft)));
    if (event.key === "Escape") settle(() => closeByKeyboard(onCancel));
  }

  function closeByKeyboard(action: () => void) {
    onKeyboardClose();
    action();
  }

  return (
    <input
      aria-label="Título del cuaderno"
      defaultValue={title}
      maxLength={TITLE_MAX_LENGTH}
      autoFocus
      onFocus={(event) => event.currentTarget.select()}
      onKeyDown={handleKeyDown}
      onBlur={(event) => settle(() => onSave(event.currentTarget.value))}
      className="-mx-2 h-10 min-w-0 flex-1 rounded-2xl border border-foreground/60 bg-background/50 px-2 text-2xl font-medium tracking-tight text-foreground"
    />
  );
}
