import type { ButtonHTMLAttributes } from "react";
import { actionClassName, type ActionSize, type ActionVariant } from "./action-styles";

interface ActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ActionVariant;
  size?: ActionSize;
}

/** The glass world's pill for real buttons (submit, step changes); same look as ActionLink. */
export function ActionButton({ variant = "solid", size = "md", type = "button", className = "", ...props }: ActionButtonProps) {
  return (
    <button
      type={type}
      className={`${actionClassName(variant, size)} disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
      {...props}
    />
  );
}
