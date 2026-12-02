import { AlertIcon } from "./icons";

/**
 * A form-level message the student must read (failed submit). Announced at once by screen readers.
 * The red marks the icon and the edge only; the text stays in foreground for contrast.
 */
export function FormAlert({ children }: { children: string }) {
  return (
    <p role="alert" className="flex items-start gap-3 rounded-2xl border border-error/40 bg-error/10 px-4 py-3 text-sm">
      <AlertIcon className="mt-px size-5 shrink-0 text-error" />
      {children}
    </p>
  );
}
