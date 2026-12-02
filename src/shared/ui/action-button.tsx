import type { ComponentProps } from "react";
import { actionClassName, type ActionSize, type ActionVariant } from "./action-styles";

/** `ComponentProps<"button">` includes `ref`, a plain prop since React 19. */
interface ActionButtonProps extends ComponentProps<"button"> {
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
