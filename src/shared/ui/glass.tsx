import type { HTMLAttributes } from "react";

type GlassElement = "div" | "section" | "aside" | "header" | "article";
type GlassShape = "panel" | "pill" | "circle";

type GlassLayer = "surface" | "inner";

interface GlassProps extends HTMLAttributes<HTMLElement> {
  as?: GlassElement;
  shape?: GlassShape;
  /** "inner" is for glass placed on another glass pane: it skips the second backdrop blur. */
  layer?: GlassLayer;
}

const layerStyles: Record<GlassLayer, string> = {
  surface: "glass",
  inner: "glass-inner",
};

const shapeStyles: Record<GlassShape, string> = {
  panel: "rounded-glass",
  pill: "rounded-full",
  circle: "rounded-full aspect-square",
};

/** The only owner of the glass material: blur, translucency, edge and top highlight. */
export function Glass({ as: Element = "div", shape = "panel", layer = "surface", className = "", ...props }: GlassProps) {
  return <Element className={`${layerStyles[layer]} ${shapeStyles[shape]} ${className}`} {...props} />;
}
