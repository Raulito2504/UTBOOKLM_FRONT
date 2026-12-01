"use client";

import { useId } from "react";

export interface SelectOption<T extends string> {
  value: T;
  label: string;
}

interface SelectFieldProps<T extends string> {
  label: string;
  value: T;
  options: readonly SelectOption<T>[];
  onChange: (value: T) => void;
  disabled?: boolean;
  /** Keeps the label for screen readers only, for use inside a list row. */
  hideLabel?: boolean;
}

export function SelectField<T extends string>({
  label,
  value,
  options,
  onChange,
  disabled = false,
  hideLabel = false,
}: SelectFieldProps<T>) {
  const selectId = useId();

  function handleChange(rawValue: string) {
    const selected = options.find((option) => option.value === rawValue);
    if (selected) onChange(selected.value);
  }

  return (
    <div>
      <label
        htmlFor={selectId}
        className={hideLabel ? "sr-only" : "text-sm font-medium text-foreground"}
      >
        {label}
      </label>
      <select
        id={selectId}
        value={value}
        disabled={disabled}
        onChange={(event) => handleChange(event.target.value)}
        className={`h-11 rounded-lg border border-border bg-card px-3 text-sm disabled:cursor-not-allowed disabled:opacity-60 ${
          hideLabel ? "" : "mt-1.5 w-full"
        }`}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
