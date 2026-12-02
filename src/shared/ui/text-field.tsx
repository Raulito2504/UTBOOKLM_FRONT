import type { InputHTMLAttributes, ReactNode } from "react";

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
  /** A control drawn inside the field's right edge, such as a show-password toggle. */
  trailing?: ReactNode;
}

/**
 * The glass world's text input: a field sunk into the pane (ground colour at half strength, hairline edge).
 * 16px text so mobile Safari does not zoom on focus.
 */
export function TextField({ label, hint, trailing, id, className = "", ...props }: TextFieldProps) {
  const inputId = id ?? props.name;
  const hintId = hint ? `${inputId}-hint` : undefined;

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={inputId} className="text-sm font-medium">
        {label}
      </label>
      <div className="relative">
        <input
          id={inputId}
          aria-describedby={hintId}
          className={`h-12 w-full rounded-2xl border border-glass-edge bg-background/50 px-4 text-base text-foreground transition-colors duration-300 placeholder:text-muted hover:border-foreground/30 focus-visible:border-foreground/60 disabled:cursor-not-allowed disabled:opacity-60 read-only:text-muted ${trailing ? "pr-24" : ""} ${className}`}
          {...props}
        />
        {trailing && <div className="absolute inset-y-0 right-2 flex items-center">{trailing}</div>}
      </div>
      {hint && (
        <p id={hintId} className="text-sm text-muted">
          {hint}
        </p>
      )}
    </div>
  );
}
