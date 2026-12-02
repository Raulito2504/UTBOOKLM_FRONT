"use client";

import { useDisclosure } from "@/src/shared/layout/use-disclosure";
import { Glass } from "@/src/shared/ui/glass";
import { MoreIcon } from "@/src/shared/ui/icons";

const NOTEBOOK_MENU_ID = "notebook-menu";

interface NotebookMenuProps {
  onRename: () => void;
  onDelete: () => void;
}

/**
 * "⋯" beside the title: rename and delete. The panel opens over the pane's content, so it takes the raised glass
 * (near-opaque, no second blur).
 */
export function NotebookMenu({ onRename, onDelete }: NotebookMenuProps) {
  const { isOpen, toggle, close, triggerRef, panelRef } = useDisclosure();

  /** Focus goes back to the trigger first, so a dialog the action opens returns it there when it closes. */
  function choose(action: () => void) {
    close();
    triggerRef.current?.focus();
    action();
  }

  return (
    <div className="relative shrink-0">
      <button
        ref={triggerRef}
        type="button"
        aria-label="Opciones del cuaderno"
        aria-expanded={isOpen}
        aria-controls={NOTEBOOK_MENU_ID}
        onClick={toggle}
        className="flex size-9 items-center justify-center rounded-full text-muted transition-colors duration-300 hover:bg-glass-edge hover:text-foreground aria-expanded:bg-glass-edge aria-expanded:text-foreground"
      >
        <MoreIcon className="size-5" />
      </button>
      {isOpen && (
        <div ref={panelRef} id={NOTEBOOK_MENU_ID} className="absolute right-0 top-full z-10 mt-2 w-56">
          <Glass layer="raised" shape="tile" className="flex flex-col p-2">
            <MenuRow onClick={() => choose(onRename)}>Renombrar</MenuRow>
            <MenuRow onClick={() => choose(onDelete)}>Borrar cuaderno</MenuRow>
          </Glass>
        </div>
      )}
    </div>
  );
}

function MenuRow({ onClick, children }: { onClick: () => void; children: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-xl px-4 py-3 text-left text-sm font-medium text-muted transition-colors duration-300 hover:bg-glass-edge hover:text-foreground"
    >
      {children}
    </button>
  );
}
