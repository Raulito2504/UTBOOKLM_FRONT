import { Glass } from "@/src/shared/ui/glass";
import { CloseIcon } from "@/src/shared/ui/icons";
import { type AnswerPassage, answerPassages, demoQuestion, sourcesChecked, sourcesTotal } from "../demo-content";
import { checkSlice, passageSlice, sheetRiseSlice, sourceCounterTiming } from "../story-timing";
import { SourceCheck } from "./source-check";

/**
 * The glass bottom sheet: a study answer whose passages are verified against their sources. Inside the
 * scroll story it rises, writes itself and lands each check in turn; elsewhere it shows its final state.
 */
export function AnswerSheet() {
  return (
    <Glass className="scene-part scene-sheet absolute inset-x-0 bottom-0 top-56 px-5 pb-6 pt-3" style={sheetRiseSlice()}>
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
      <SourceCounter />
      <Glass as="div" shape="circle" layer="inner" className="flex size-8 items-center justify-center text-muted">
        <CloseIcon className="size-4" />
      </Glass>
    </div>
  );
}

/** The visible number comes from CSS (it follows the scroll); assistive technology reads the final count. */
function SourceCounter() {
  return (
    <p className="font-data text-xs text-muted">
      <span aria-hidden="true">
        Revisando fuente <span className="scene-counter" style={sourceCounterTiming(sourcesChecked)} /> de {sourcesTotal}
      </span>
      <span className="sr-only">
        Revisando fuente {sourcesChecked} de {sourcesTotal}
      </span>
    </p>
  );
}

function AnswerText() {
  return (
    <p className="mt-3 text-lg font-medium leading-snug sm:text-xl tracking-tight mask-b-from-60% mask-b-to-100%">
      {answerPassages.map((passage, index) => (
        <Passage key={passage.text} passage={passage} index={index} checkIndex={checksBefore(index)} />
      ))}
    </p>
  );
}

function checksBefore(index: number): number {
  return answerPassages.slice(0, index).filter((passage) => passage.source).length;
}

/** Keeps the citation glued to the passage's last word so a check never starts a line alone. */
function Passage({ passage, index, checkIndex }: { passage: AnswerPassage; index: number; checkIndex: number }) {
  const splitAt = passage.text.lastIndexOf(" ") + 1;
  return (
    <span className="scene-part scene-write" style={passageSlice(index)}>
      {passage.text.slice(0, splitAt)}
      <span className="whitespace-nowrap">
        {passage.text.slice(splitAt)}
        {passage.source && <SourceCheck source={passage.source} style={checkSlice(checkIndex)} />}
      </span>{" "}
    </span>
  );
}
