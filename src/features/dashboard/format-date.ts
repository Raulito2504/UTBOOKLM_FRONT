const shortDate = new Intl.DateTimeFormat("es-MX", { day: "numeric", month: "short" });

/** "12 nov". */
export function formatShortDate(isoDate: string): string {
  return shortDate.format(new Date(isoDate));
}

/** "hace 3 h", "ayer", or the short date for anything older. */
export function formatWhen(isoDate: string, now = Date.now()): string {
  const hoursAgo = Math.floor((now - new Date(isoDate).getTime()) / (1000 * 60 * 60));

  if (hoursAgo < 1) return "hace un momento";
  if (hoursAgo < 24) return `hace ${hoursAgo} h`;
  if (hoursAgo < 48) return "ayer";
  return formatShortDate(isoDate);
}
