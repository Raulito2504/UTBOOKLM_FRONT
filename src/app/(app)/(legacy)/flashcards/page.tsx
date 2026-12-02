import { FlashcardsView } from "@/src/features/flashcards/components/flashcards-view";

interface FlashcardsPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

/** `?deck=<id>` starts reviewing that deck; `?exam=<id>` shows that exam (both linked from a notebook's Studio). */
export default async function FlashcardsPage({ searchParams }: FlashcardsPageProps) {
  const { deck, exam } = await searchParams;
  return <FlashcardsView focusDeckId={typeof deck === "string" ? deck : null} focusExamId={typeof exam === "string" ? exam : null} />;
}
