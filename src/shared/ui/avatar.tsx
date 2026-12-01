type AvatarSize = "sm" | "md";

const sizeStyles: Record<AvatarSize, string> = {
  sm: "size-8 text-xs",
  md: "size-10 text-sm",
};

/** A person shown by their initials: never a photo. The full name is announced to assistive technology. */
export function Avatar({ initials, name, size = "md" }: { initials: string; name: string; size?: AvatarSize }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full border border-glass-edge bg-surface font-medium ${sizeStyles[size]}`}
    >
      <span aria-hidden="true">{initials}</span>
      <span className="sr-only">{name}</span>
    </span>
  );
}
