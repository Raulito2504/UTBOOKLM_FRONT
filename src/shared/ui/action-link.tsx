import Link, { type LinkProps } from "next/link";
import type { AnchorHTMLAttributes } from "react";

type ActionLinkVariant = "solid" | "glass";

type ActionLinkProps = LinkProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    variant?: ActionLinkVariant;
    size?: "md" | "sm";
  };

const variantStyles: Record<ActionLinkVariant, string> = {
  solid: "bg-foreground text-on-solid hover:bg-foreground/90",
  glass: "glass rounded-full text-foreground hover:bg-glass-edge",
};

const sizeStyles = {
  md: "h-12 px-6 text-base",
  sm: "h-9 px-4 text-sm",
};

/** A navigation action drawn as a pill: the glass world's button for links. */
export function ActionLink({ variant = "solid", size = "md", className = "", ...props }: ActionLinkProps) {
  return (
    <Link
      className={`inline-flex items-center justify-center rounded-full font-medium transition-colors duration-300 ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      {...props}
    />
  );
}
