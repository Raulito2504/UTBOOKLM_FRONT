import type { HTMLAttributes } from "react";

type GlassElement = "div" | "section" | "aside" | "header" | "article";
type GlassShape = "panel" | "pill" | "circle";

interface GlassProps extends HTMLAttributes<HTMLElement> {
  as?: GlassElement;
  shape?: GlassShape;
}

const shapeStyles: Record<GlassShape, string> = {
  panel: "rounded-glass",
  pill: "rounded-full",
  circle: "rounded-full aspect-square",
};

/** The only owner of the glass material: blur, translucency, edge and top highlight. */
export function Glass({ as: Element = "div", shape = "panel", className = "", ...props }: GlassProps) {
  return <Element className={`glass ${shapeStyles[shape]} ${className}`} {...props} />;
}
