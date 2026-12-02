import { apiClient } from "@/src/shared/api/client";
import type { FlashcardCard, FlashcardDeck, GenerateFlashcardsRequest, GenerateQuizRequest, Quiz, QuizAttempt, QuizQuestion } from "./backend-types";

/** Newest first; `notebookId` keeps only what that notebook generated. */
export const listFlashcardDecks = (notebookId?: string) => apiClient<FlashcardDeck[]>(`/flashcards/decks${notebookQuery(notebookId)}`);
export const generateFlashcardDeck = (payload: GenerateFlashcardsRequest) => apiClient<FlashcardDeck>("/flashcards/generate", { method: "POST", body: JSON.stringify(payload) });
export const listDeckCards = (deckId: string) => apiClient<FlashcardCard[]>(`/flashcards/decks/${deckId}/cards`);
export const reviewFlashcard = (cardId: string, remembered: boolean) => apiClient<void>(`/flashcards/${cardId}/reviews`, { method: "POST", body: JSON.stringify({ remembered }) });
/** Newest first; `notebookId` keeps only what that notebook generated. */
export const listQuizzes = (notebookId?: string) => apiClient<Quiz[]>(`/quizzes${notebookQuery(notebookId)}`);
export const generateQuiz = (payload: GenerateQuizRequest) => apiClient<Quiz>("/quizzes/generate", { method: "POST", body: JSON.stringify(payload) });
export const listQuizQuestions = (quizId: string) => apiClient<QuizQuestion[]>(`/quizzes/${quizId}/questions`);
export const submitQuizAnswers = (quizId: string, answers: Record<string, string>) => apiClient<QuizAttempt>(`/quizzes/${quizId}/answers`, { method: "POST", body: JSON.stringify({ answers }) });

function notebookQuery(notebookId?: string): string {
  return notebookId ? `?notebook_id=${encodeURIComponent(notebookId)}&limit=100` : "";
}
