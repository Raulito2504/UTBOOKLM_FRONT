"use client";

import { useId } from "react";
import { useDisclosure } from "@/src/shared/layout/use-disclosure";
import { Glass } from "@/src/shared/ui/glass";
import { MoreIcon } from "@/src/shared/ui/icons";

interface NotebookMenuProps {
  /** The trigger's accessible name; the home names each card's notebook, since many menus share the page. */
  triggerLabel: string;
  onRename: () => void;
  onDelete: () => void;
}

/**
 * "⋯": rename and delete a notebook, beside its title in the workspace and on its card in the home. The panel opens
 * over other glass, so it takes the raised glass (near-opaque, no second blur).
 */
export function NotebookMenu({ triggerLabel, onRename, onDelete }: NotebookMenuProps) {
  const { isOpen, toggle, close, triggerRef, panelRef } = useDisclosure();
  const menuId = useId();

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
        aria-label={triggerLabel}
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={toggle}
        className="flex size-9 items-center justify-center rounded-full text-muted transition-colors duration-300 hover:bg-glass-edge hover:text-foreground aria-expanded:bg-glass-edge aria-expanded:text-foreground"
      >
        <MoreIcon className="size-5" />
      </button>
      {isOpen && (
        <div ref={panelRef} id={menuId} className="absolute right-0 top-full z-10 mt-2 w-56">
          <Glass layer="raised" shape="tile" className="flex flex-col p-2">
            <MenuRow onClick={() => choose(onRename)}>Editar título</MenuRow>
            <MenuRow onClick={() => choose(onDelete)}>Eliminar</MenuRow>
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
