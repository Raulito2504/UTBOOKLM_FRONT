import type { RegisterStep } from "./register-steps";

interface StepProgressProps {
  steps: RegisterStep[];
  currentIndex: number;
}

/** The current step's title, "Paso n de N" and a segmented track; the change is announced politely. */
export function StepProgress({ steps, currentIndex }: StepProgressProps) {
  return (
    <div className="flex flex-col gap-3">
      <p aria-live="polite" className="flex items-baseline justify-between gap-3">
        <span className="font-display text-xl font-medium tracking-tight">{steps[currentIndex].title}</span>
        <span className="font-data text-xs text-muted">
          Paso {currentIndex + 1} de {steps.length}
        </span>
      </p>
      <ol aria-hidden="true" className="flex gap-2">
        {steps.map((step, index) => (
          <li
            key={step.id}
            className={`h-1 flex-1 rounded-full transition-colors duration-300 ${index <= currentIndex ? "bg-foreground" : "bg-glass-edge"}`}
          />
        ))}
      </ol>
    </div>
  );
}
