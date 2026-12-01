import { Glass } from "@/src/shared/ui/glass";
import { CloseIcon } from "@/src/shared/ui/icons";
import { type AnswerPassage, answerPassages, demoQuestion, sourcesChecked, sourcesTotal } from "../demo-content";
import { SourceCheck } from "./source-check";

/** The glass bottom sheet: a study answer whose passages are verified against their sources. */
export function AnswerSheet() {
  return (
    <Glass className="absolute inset-x-0 bottom-0 top-60 px-5 pb-6 pt-3">
      <SheetHandle />
      <SheetHeader />
      <p className="mt-4 text-sm text-muted">{demoQuestion}</p>
      <AnswerText />
    </Glass>
  );
}

function SheetHandle() {
  return <div className="mx-auto h-1 w-10 rounded-full bg-foreground/25" />;
}

function SheetHeader() {
  return (
    <div className="mt-3 flex items-center justify-between">
      <p className="font-data text-xs text-muted">
        Revisando fuente {sourcesChecked} de {sourcesTotal}
      </p>
      <Glass as="div" shape="circle" className="flex size-8 items-center justify-center text-muted">
        <CloseIcon className="size-4" />
      </Glass>
    </div>
  );
}

function AnswerText() {
  return (
    <p className="mt-3 text-xl font-medium leading-snug tracking-tight mask-b-from-60% mask-b-to-100%">
      {answerPassages.map((passage) => (
        <Passage key={passage.text} passage={passage} />
      ))}
    </p>
  );
}

/** Keeps the citation glued to the passage's last word so a check never starts a line alone. */
function Passage({ passage }: { passage: AnswerPassage }) {
  const splitAt = passage.text.lastIndexOf(" ") + 1;
  return (
    <>
      {passage.text.slice(0, splitAt)}
      <span className="whitespace-nowrap">
        {passage.text.slice(splitAt)}
        {passage.source && <SourceCheck source={passage.source} />}
      </span>{" "}
    </>
  );
}
