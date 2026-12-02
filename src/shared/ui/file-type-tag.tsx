/** The white file-type tag ("PDF", "PPTX") in mono micro type. */
export function FileTypeTag({ type }: { type: string }) {
  return (
    <span className="rounded-md bg-foreground px-1.5 py-0.5 font-data text-2xs font-medium text-on-solid">{type}</span>
  );
}
