/*
 * Synthetic demo content for the landing's product mockups. It shows how the product works; it is not
 * real student data, and the page labels it as an example.
 */
export interface DemoDocument {
  initials: string;
  title: string;
  fileType: "PDF" | "PPTX";
}

export interface AnswerPassage {
  text: string;
  /** The cited source that verifies this passage; null while it is still being checked. */
  source: { number: number; document: string; page: number } | null;
}

export const recentDocuments: DemoDocument[] = [
  { initials: "IS", title: "Ingeniería de Software, Unidad 5", fileType: "PDF" },
  { initials: "BD", title: "Bases de datos: normalización", fileType: "PPTX" },
  { initials: "C2", title: "Cálculo II: integrales", fileType: "PDF" },
];

export const demoQuestion = "¿En qué se diferencia el modelo en cascada de Scrum?";

export const answerPassages: AnswerPassage[] = [
  {
    text: "El modelo en cascada avanza por fases que se cierran una tras otra.",
    source: { number: 1, document: "Ingeniería de Software, Unidad 5", page: 12 },
  },
  {
    text: "Como cada fase depende de la anterior, un cambio tardío obliga a rehacer trabajo.",
    source: { number: 2, document: "Ingeniería de Software, Unidad 5", page: 14 },
  },
  {
    text: "Scrum entrega en sprints de dos a cuatro semanas",
    source: { number: 3, document: "Ingeniería de Software, Unidad 5", page: 21 },
  },
  {
    text: "y ajusta el plan al final de cada uno.",
    source: { number: 4, document: "Ingeniería de Software, Unidad 5", page: 22 },
  },
  {
    text: "Por eso conviene cuando los requisitos todavía cambian durante el semestre y el equipo necesita",
    source: null,
  },
];

export const sourcesChecked = answerPassages.filter((passage) => passage.source).length;
export const sourcesTotal = answerPassages.length;

/** The document the demo question is asked about: the first recent one, selected in the picker. */
export const consultedDocument = recentDocuments[0];

export interface RetrievedFragment {
  page: number;
  excerpt: string;
}

/** What the search finds in the consulted document before the answer is written. */
export const retrievedFragments: RetrievedFragment[] = [
  {
    page: 12,
    excerpt: "En el modelo en cascada cada fase se cierra antes de que empiece la siguiente.",
  },
  {
    page: 14,
    excerpt: "Un cambio de requisitos en una fase avanzada obliga a regresar a las fases anteriores.",
  },
  {
    page: 21,
    excerpt: "Scrum organiza el trabajo en sprints de dos a cuatro semanas con revisión al cierre.",
  },
];

/** The first cited source, opened the way the app's "Fuentes citadas" list shows it. */
export const openedCitation = {
  number: 1,
  document: consultedDocument.title,
  page: retrievedFragments[0].page,
  excerpt: retrievedFragments[0].excerpt,
};

export interface StreakDay {
  label: string;
  isStudied: boolean;
  isToday: boolean;
}

/** The streak screen: this week studied Monday to Friday, today is Friday. */
export const demoStreak = {
  current: 12,
  best: 21,
  activeDays: 64,
  week: [
    { label: "L", isStudied: true, isToday: false },
    { label: "M", isStudied: true, isToday: false },
    { label: "M", isStudied: true, isToday: false },
    { label: "J", isStudied: true, isToday: false },
    { label: "V", isStudied: true, isToday: true },
    { label: "S", isStudied: false, isToday: false },
    { label: "D", isStudied: false, isToday: false },
  ] satisfies StreakDay[],
};

const CALENDAR_WEEKS = 18;
const DAYS_PER_WEEK = 7;

/** Activity levels 0 to 4 for the mini calendar, deterministic so the server and client render alike. */
export const activityLevels: number[] = Array.from({ length: CALENDAR_WEEKS * DAYS_PER_WEEK }, (_, day) =>
  Math.max(0, ((day * 7 + (day % 5) * 3) % 9) - 4),
);

export interface RoomMemberDemo {
  initials: string;
  name: string;
  role: "owner" | "editor" | "reader";
  isDrawing: boolean;
}

/** A study room with its whiteboard in use. */
export const demoRoom = {
  name: "Repaso, Parcial 2",
  visibility: "Privada",
  members: [
    { initials: "DM", name: "Diana Méndez", role: "owner", isDrawing: false },
    { initials: "AR", name: "Arturo Ríos", role: "editor", isDrawing: true },
    { initials: "LS", name: "Luisa Salas", role: "reader", isDrawing: false },
  ] satisfies RoomMemberDemo[],
  /** Phases drawn on the board, left to right. */
  boardPhases: ["Requisitos", "Diseño", "Código", "Pruebas"],
};

/** A generated flashcard: the app's types are Definición, Concepto and Aplicación. */
export const demoFlashcard = {
  type: "Concepto",
  question: "¿Qué caracteriza al modelo en cascada?",
  answer: "Avanza por fases que se cierran una tras otra, así que un cambio tardío obliga a rehacer trabajo.",
  document: consultedDocument.title,
};

/** A practice exam question: exams have 10 questions of multiple choice, true or false and open answer. */
export const demoExamQuestion = {
  examTitle: "Examen de práctica · Ingeniería de Software",
  questionCount: 10,
  position: 3,
  prompt: "¿Qué metodología entrega el trabajo en sprints de dos a cuatro semanas?",
  options: ["Cascada", "Scrum", "Modelo en V"],
  chosenOption: "Scrum",
};

export type DocumentStatus = "Indexado" | "Procesando";

/** The shared library with each document's indexing status. */
export const demoLibrary: { title: string; fileType: DemoDocument["fileType"]; status: DocumentStatus }[] = [
  { title: recentDocuments[0].title, fileType: recentDocuments[0].fileType, status: "Indexado" },
  { title: recentDocuments[1].title, fileType: recentDocuments[1].fileType, status: "Indexado" },
  { title: "Estadística: pruebas de hipótesis", fileType: "PDF", status: "Procesando" },
];

/** The summary the app generates from the selected documents. */
export const demoSummary = [
  "Cascada ordena el proyecto en fases secuenciales con entregables al cierre de cada una.",
  "Scrum trabaja en sprints cortos y revisa el plan al terminar cada uno.",
  "Elegir entre ambos depende de qué tan estables sean los requisitos.",
];
