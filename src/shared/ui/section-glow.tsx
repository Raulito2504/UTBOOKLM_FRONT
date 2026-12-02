type GlowShape = "disc" | "band";

const shapeStyles: Record<GlowShape, string> = {
  disc: "size-160",
  /** A row of cards: the caller sets the band's horizontal span; it fills the row's height. */
  band: "inset-y-0",
};

/**
 * Silver light behind a group of glass panes, so their blur has light to act on. One per group keeps the
 * number of blurred layers low; `className` places it.
 */
export function SectionGlow({ className, shape = "disc" }: { className: string; shape?: GlowShape }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className={`absolute rounded-full bg-halo/15 blur-atmosphere ${shapeStyles[shape]} ${className}`} />
    </div>
  );
}
