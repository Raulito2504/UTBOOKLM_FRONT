import Link, { type LinkProps } from "next/link";
import type { AnchorHTMLAttributes } from "react";
import { actionClassName, type ActionSize, type ActionVariant } from "./action-styles";

type ActionLinkProps = LinkProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    variant?: ActionVariant;
    size?: ActionSize;
  };

/** A navigation action drawn as a pill: the glass world's button for links. */
export function ActionLink({ variant = "solid", size = "md", className = "", ...props }: ActionLinkProps) {
  return <Link className={`${actionClassName(variant, size)} ${className}`} {...props} />;
}
