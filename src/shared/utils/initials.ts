/** Up to two initials from a person's name, for avatars; "?" when the name is empty. */
export function initialsOf(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const initials = words.slice(0, 2).map((word) => word[0]);
  return initials.join("").toUpperCase() || "?";
}
