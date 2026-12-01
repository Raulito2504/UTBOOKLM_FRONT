import type { CSSProperties } from "react";
import { CheckCircleIcon } from "@/src/shared/ui/icons";
import type { AnswerPassage } from "../demo-content";

type VerifiedSource = NonNullable<AnswerPassage["source"]>;

/** The inline citation mark: the only place the accent colour appears. */
export function SourceCheck({ source, style }: { source: VerifiedSource; style?: CSSProperties }) {
  return (
    <span className="story-part story-check inline-flex translate-y-0.5 px-1 text-accent" style={style}>
      <CheckCircleIcon className="size-5" />
      <span className="sr-only">
        Fuente {source.number}: {source.document}, página {source.page}
      </span>
    </span>
  );
}
