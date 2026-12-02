/**
 * One silver glow behind a group of glass panes, so their blur has light to act on. One per section keeps
 * the number of blurred layers low; `className` places it.
 */
export function SectionGlow({ className }: { className: string }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className={`absolute size-160 rounded-full bg-halo/15 blur-atmosphere ${className}`} />
    </div>
  );
}
