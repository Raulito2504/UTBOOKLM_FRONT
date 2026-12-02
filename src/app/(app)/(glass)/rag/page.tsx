import { NotebookView } from "@/src/features/notebooks/components/notebook-view";
import { NotebooksHome } from "@/src/features/notebooks/components/notebooks-home";

interface RagPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

/** `/rag?chat=<id>` opens that notebook; without it, the notebooks home (`?new=1` opens "Elige tus fuentes" on it). */
export default async function RagPage({ searchParams }: RagPageProps) {
  const { chat, new: isCreating } = await searchParams;

  if (typeof chat === "string") return <NotebookView key={chat} notebookId={chat} />;
  return <NotebooksHome isCreating={isCreating === "1"} />;
}
