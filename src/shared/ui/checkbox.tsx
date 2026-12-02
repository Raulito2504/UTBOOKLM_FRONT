import type { InputHTMLAttributes, ReactNode } from "react";
import { CheckIcon } from "./icons";

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: ReactNode;
}

/**
 * The glass world's checkbox: the native input keeps semantics and keyboard use, `appearance-none` drops the
 * browser's square, and the check is drawn on top (Chalk White fill, Ink on White check when checked).
 */
export function Checkbox({ label, className = "", ...props }: CheckboxProps) {
  return (
    <label className={`flex items-center gap-3 text-sm text-muted ${className}`}>
      <span className="relative flex size-5 shrink-0">
        <input
          type="checkbox"
          className="peer size-5 appearance-none rounded-md border border-muted bg-background/50 transition-colors duration-300 checked:border-foreground checked:bg-foreground hover:border-foreground disabled:cursor-not-allowed disabled:opacity-60"
          {...props}
        />
        <CheckIcon className="pointer-events-none absolute inset-0.5 text-on-solid opacity-0 peer-checked:opacity-100" />
      </span>
      {label}
    </label>
  );
}
