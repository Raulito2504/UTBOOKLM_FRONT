import { CheckCircleIcon } from "@/src/shared/ui/icons";
import type { AnswerPassage } from "../demo-content";

type VerifiedSource = NonNullable<AnswerPassage["source"]>;

/** The inline citation mark: the only place the accent colour appears. */
export function SourceCheck({ source }: { source: VerifiedSource }) {
  return (
    <span className="inline-flex translate-y-0.5 px-1 text-accent">
      <CheckCircleIcon className="size-5" />
      <span className="sr-only">
        Fuente {source.number}: {source.document}, página {source.page}
      </span>
    </span>
  );
}
