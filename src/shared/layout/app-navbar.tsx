"use client";

import Link from "next/link";
import type { Ref } from "react";
import { Glass } from "@/src/shared/ui/glass";
import { ActionButton } from "@/src/shared/ui/action-button";
import { AccountMenuButton, AccountMenuPanel } from "./account-menu";
import { GlassHeader } from "./glass-header";
import { isActivePath, mainNavItems } from "./navigation";
import { useDisclosure } from "./use-disclosure";

const SECTIONS_MENU_ID = "app-sections-menu";

/**
 * The app's top navigation in the glass world: the sections inline from `lg`, a "Menú" panel below it, and
 * the account panel on the right. Triggers live in the pill; panels open beside it (see GlassHeader).
 */
export function AppNavbar({ currentPath, isFullWidth }: { currentPath: string; isFullWidth: boolean }) {
  const {
    isOpen: isSectionsOpen,
    toggle: toggleSections,
    close: closeSections,
    triggerRef: sectionsTriggerRef,
    panelRef: sectionsPanelRef,
  } = useDisclosure();
  const { isOpen: isAccountOpen, toggle: toggleAccount, triggerRef: accountTriggerRef, panelRef: accountPanelRef } = useDisclosure();

  const menus = (
    <>
      {isSectionsOpen && <SectionsPanel ref={sectionsPanelRef} currentPath={currentPath} onNavigate={closeSections} />}
      {isAccountOpen && <AccountMenuPanel ref={accountPanelRef} />}
    </>
  );

  return (
    <GlassHeader homeHref="/dashboard" menus={menus} isFullWidth={isFullWidth}>
      <nav aria-label="Secciones" className="hidden items-center gap-1 lg:flex">
        {mainNavItems.map((item) => (
          <SectionLink key={item.href} href={item.href} label={item.label} isActive={isActivePath(currentPath, item.href)} />
        ))}
      </nav>
      <div className="flex items-center gap-2">
        <ActionButton
          ref={sectionsTriggerRef}
          variant="outline"
          size="sm"
          className="lg:hidden"
          aria-expanded={isSectionsOpen}
          aria-controls={SECTIONS_MENU_ID}
          onClick={toggleSections}
        >
          {isSectionsOpen ? "Cerrar" : "Menú"}
        </ActionButton>
        <AccountMenuButton ref={accountTriggerRef} aria-expanded={isAccountOpen} onClick={toggleAccount} />
      </div>
    </GlassHeader>
  );
}

interface SectionsPanelProps {
  ref: Ref<HTMLDivElement>;
  currentPath: string;
  onNavigate: () => void;
}

/** Below `lg` the sections live in a panel under the header pill. */
function SectionsPanel({ ref, currentPath, onNavigate }: SectionsPanelProps) {
  return (
    <div ref={ref} id={SECTIONS_MENU_ID} className="absolute inset-x-4 top-full mt-3 sm:inset-x-6 lg:hidden">
      <Glass className="p-2">
        <nav aria-label="Secciones">
          <ul>
            {mainNavItems.map((item) => (
              <li key={item.href}>
                <SectionLink
                  href={item.href}
                  label={item.label}
                  isActive={isActivePath(currentPath, item.href)}
                  onNavigate={onNavigate}
                  block
                />
              </li>
            ))}
          </ul>
        </nav>
      </Glass>
    </div>
  );
}

interface SectionLinkProps {
  href: string;
  label: string;
  isActive: boolean;
  onNavigate?: () => void;
  /** A full-width row (the mobile panel) instead of an inline pill. */
  block?: boolean;
}

function SectionLink({ href, label, isActive, onNavigate, block = false }: SectionLinkProps) {
  const shape = block ? "flex rounded-2xl px-4 py-3" : "inline-flex h-9 items-center rounded-full px-3";
  const tone = isActive ? "bg-glass-edge text-foreground" : "text-muted hover:text-foreground";

  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={isActive ? "page" : undefined}
      className={`${shape} ${tone} whitespace-nowrap text-sm font-medium transition-colors duration-300`}
    >
      {label}
    </Link>
  );
}
