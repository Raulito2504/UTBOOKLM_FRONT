import type { HTMLAttributes } from "react";

type GlassElement = "div" | "section" | "aside" | "header" | "article";
/** `tile` (1rem) is for a panel that opens inside a pane, like the inner chips and fields. */
type GlassShape = "panel" | "tile" | "pill" | "circle";

type GlassLayer = "surface" | "inner" | "raised";

interface GlassProps extends HTMLAttributes<HTMLElement> {
  as?: GlassElement;
  shape?: GlassShape;
  /**
   * "inner" is for glass placed on another glass pane: it skips the second backdrop blur. "raised" is a panel that
   * opens over a pane's content (a menu): same edge, near-opaque fill so the text under it does not show through.
   */
  layer?: GlassLayer;
}

const layerStyles: Record<GlassLayer, string> = {
  surface: "glass",
  inner: "glass-inner",
  raised: "glass-raised",
};

const shapeStyles: Record<GlassShape, string> = {
  panel: "rounded-glass",
  tile: "rounded-2xl",
  pill: "rounded-full",
  circle: "rounded-full aspect-square",
};

/** The only owner of the glass material: blur, translucency, edge and top highlight. */
export function Glass({ as: Element = "div", shape = "panel", layer = "surface", className = "", ...props }: GlassProps) {
  return <Element className={`${layerStyles[layer]} ${shapeStyles[shape]} ${className}`} {...props} />;
}
