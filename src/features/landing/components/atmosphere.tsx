/**
 * Silver light behind the glass: blurred light curves and soft radial glows. Pure background ambience;
 * it carries no meaning and is hidden from assistive technology. The light stays pinned behind the
 * viewport while the story scrolls, so the pinned phone never loses it.
 */
export function Atmosphere() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-clip mask-y-from-80%">
      <div className="sticky top-0 h-svh">
        <Glows />
        <LightCurves />
      </div>
    </div>
  );
}

function Glows() {
  return (
    <>
      <div className="absolute -right-40 top-10 size-160 rounded-full bg-halo/15 blur-atmosphere" />
      <div className="absolute -left-56 bottom-0 size-140 rounded-full bg-halo-deep/25 blur-atmosphere" />
    </>
  );
}

function LightCurves() {
  return (
    <svg
      viewBox="0 0 1200 900"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 size-full blur-lg"
    >
      <g fill="none" strokeLinecap="round" className="stroke-halo">
        <path d="M700 -80 C 1160 120, 1240 560, 840 980" strokeWidth={18} strokeOpacity={0.6} />
        <path d="M760 -90 C 1240 130, 1310 580, 910 990" strokeWidth={10} strokeOpacity={0.45} />
        <path d="M830 -100 C 1330 140, 1390 600, 990 1000" strokeWidth={6} strokeOpacity={0.4} />
        <path d="M620 -70 C 1060 110, 1150 540, 770 970" strokeWidth={4} strokeOpacity={0.3} />
      </g>
    </svg>
  );
}

/**
 * One silver glow behind a section's glass panes, so their blur has light to act on. One per section keeps
 * the number of blurred layers low; `className` places it.
 */
export function SectionGlow({ className }: { className: string }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className={`absolute size-160 rounded-full bg-halo/15 blur-atmosphere ${className}`} />
    </div>
  );
}
