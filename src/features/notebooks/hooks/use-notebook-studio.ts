import { useEffect, useState } from "react";
import { generateFlashcardDeck, generateQuiz, listFlashcardDecks, listQuizzes } from "@/src/features/flashcards/api/backend";
import type { FlashcardDeck, Quiz } from "@/src/features/flashcards/api/backend-types";

/** What Studio generated from this notebook, newest first. */
export type GeneratedItem =
  | { kind: "deck"; id: string; title: string; cardCount: number; createdAt: string }
  | { kind: "exam"; id: string; title: string; createdAt: string };

export type StudioAction = "flashcards" | "exam";

export type GeneratedPhase = "loading" | "ready" | "failed";

/** Decision 6 (Studio option A): ten medium cards; ten questions of every type. */
const DECK_CARD_COUNT = 10;
const EXAM_QUESTION_COUNT = 10;

export interface NotebookStudio {
  generated: GeneratedItem[];
  generatedPhase: GeneratedPhase;
  runningAction: StudioAction | null;
  failedAction: StudioAction | null;
  generate: (action: StudioAction) => Promise<void>;
}

/**
 * Flashcards and practice exams generated from the notebook's ready sources and tied to it (`notebook_id`), plus the
 * list of what it generated before.
 */
export function useNotebookStudio(notebookId: string, readySourceIds: string[]): NotebookStudio {
  const [generated, setGenerated] = useState<GeneratedItem[]>([]);
  const [generatedPhase, setGeneratedPhase] = useState<GeneratedPhase>("loading");
  const [runningAction, setRunningAction] = useState<StudioAction | null>(null);
  const [failedAction, setFailedAction] = useState<StudioAction | null>(null);

  useEffect(() => {
    let isStale = false;
    Promise.all([listFlashcardDecks(notebookId), listQuizzes(notebookId)])
      .then(([decks, quizzes]) => {
        if (isStale) return;
        setGenerated(newestFirst([...decks.map(fromDeck), ...quizzes.map(fromQuiz)]));
        setGeneratedPhase("ready");
      })
      .catch(() => {
        if (!isStale) setGeneratedPhase("failed");
      });
    return () => {
      isStale = true;
    };
  }, [notebookId]);

  async function generate(action: StudioAction) {
    setRunningAction(action);
    setFailedAction(null);
    try {
      const item = action === "flashcards" ? await generateDeck(notebookId, readySourceIds) : await generateExam(notebookId, readySourceIds);
      setGenerated((current) => [item, ...current]);
    } catch {
      setFailedAction(action);
    } finally {
      setRunningAction(null);
    }
  }

  return { generated, generatedPhase, runningAction, failedAction, generate };
}

async function generateDeck(notebookId: string, documentIds: string[]): Promise<GeneratedItem> {
  const deck = await generateFlashcardDeck({ document_ids: documentIds, notebook_id: notebookId, count: DECK_CARD_COUNT, difficulty: "medium" });
  return fromDeck(deck);
}

async function generateExam(notebookId: string, documentIds: string[]): Promise<GeneratedItem> {
  const quiz = await generateQuiz({
    document_ids: documentIds,
    notebook_id: notebookId,
    question_count: EXAM_QUESTION_COUNT,
    question_types: ["multiple_choice", "true_false", "open"],
  });
  return fromQuiz(quiz);
}

function fromDeck(deck: FlashcardDeck): GeneratedItem {
  return { kind: "deck", id: deck.id, title: deck.name, cardCount: deck.card_count, createdAt: deck.created_at };
}

function fromQuiz(quiz: Quiz): GeneratedItem {
  return { kind: "exam", id: quiz.id, title: quiz.title, createdAt: quiz.created_at };
}

function newestFirst(items: GeneratedItem[]): GeneratedItem[] {
  return [...items].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
