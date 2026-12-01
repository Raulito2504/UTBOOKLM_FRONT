import { recentDocuments } from "../demo-content";

export function RecentDocuments() {
  return (
    <div className="px-5 pt-14">
      <p className="font-data text-xs text-muted">Recientes</p>
      <ul className="mt-3 grid grid-cols-3 gap-3">
        {recentDocuments.map((document) => (
          <li key={document.title} className="flex flex-col gap-2">
            <div className="relative flex aspect-square items-center justify-center rounded-2xl border border-glass-edge bg-surface text-lg font-medium">
              {document.initials}
              <span className="absolute -bottom-1.5 right-1.5 rounded-md bg-foreground px-1.5 py-0.5 font-data text-2xs font-medium text-on-solid">
                {document.fileType}
              </span>
            </div>
            <span className="line-clamp-2 text-xs leading-snug text-muted">{document.title}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
