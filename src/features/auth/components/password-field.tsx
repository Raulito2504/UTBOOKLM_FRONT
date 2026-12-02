"use client";

import { type InputHTMLAttributes, useState } from "react";
import { TextField } from "@/src/shared/ui/text-field";

interface PasswordFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
  hint?: string;
}

/** A password input with a "Ver / Ocultar" toggle inside its right edge. */
export function PasswordField({ disabled, ...props }: PasswordFieldProps) {
  const [isVisible, setIsVisible] = useState(false);
  const toggleText = isVisible ? "Ocultar" : "Ver";

  return (
    <TextField
      {...props}
      type={isVisible ? "text" : "password"}
      disabled={disabled}
      trailing={
        <button
          type="button"
          onClick={() => setIsVisible((visible) => !visible)}
          disabled={disabled}
          aria-label={`${toggleText} contraseña`}
          aria-pressed={isVisible}
          className="h-8 rounded-full px-3 text-sm text-muted transition-colors duration-300 hover:text-foreground"
        >
          {toggleText}
        </button>
      }
    />
  );
}
