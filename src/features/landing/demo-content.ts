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
