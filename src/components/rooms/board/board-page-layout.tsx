import Link from "next/link";
import { Button } from "@/src/components/ui/button";
import { PageHeader } from "@/src/components/ui/page-header";

interface BoardPageLayoutProps {
  title: string;
  children: React.ReactNode;
}

export function BoardPageLayout({ title, children }: BoardPageLayoutProps) {
  return (
    <div>
      <PageHeader
        title={title}
        description="Pizarra colaborativa en tiempo real."
        action={
          <Link href="/rooms">
            <Button variant="secondary">Volver a Salas</Button>
          </Link>
        }
      />
      {children}
    </div>
  );
}

/** A message that replaces the board, with the same look as the rooms notices. */
export function BoardNotice({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="rounded-xl border border-amber-200 bg-amber-50 p-8 text-center"
    >
      <p className="text-sm text-amber-800">{message}</p>
    </div>
  );
}
