import { Glass } from "@/src/shared/ui/glass";
import { ScrollScene } from "@/src/shared/ui/scroll-scene";
import { activityLevels, demoStreak, type StreakDay } from "../demo-content";
import { streakDaySlice } from "../story-timing";
import { PhoneMockup } from "./phone-mockup";

export function StreakSection() {
  return (
    <section aria-labelledby="streak-title" className="mx-auto max-w-6xl px-6 py-20 lg:py-24">
      <ScrollScene kind="cover" className="grid items-center gap-16 lg:grid-cols-2">
        <figure className="order-2 flex flex-col items-center gap-4 lg:order-1">
          <PhoneMockup className="w-72 sm:w-80">
            <StreakScreen />
          </PhoneMockup>
          <figcaption className="font-data text-xs text-muted">Contenido de ejemplo</figcaption>
        </figure>
        <div className="order-1 lg:order-2">
          <h2
            id="streak-title"
            className="max-w-xl text-balance text-4xl font-medium leading-display tracking-display sm:text-5xl lg:text-6xl"
          >
            Estudia un poco cada día.
            <span className="block text-muted">Tu racha lo lleva.</span>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
            Ve cuántos días seguidos llevas, tu mejor racha y tu año de estudio en un calendario.
          </p>
        </div>
      </ScrollScene>
    </section>
  );
}

function StreakScreen() {
  return (
    <div className="flex h-full flex-col px-5 pb-5 pt-14">
      <p className="font-data text-xs text-muted">Racha actual</p>
      <p className="mt-2 flex items-baseline gap-2">
        <span className="text-7xl font-medium tracking-display">{demoStreak.current}</span>
        <span className="text-lg text-muted">días seguidos</span>
      </p>
      <WeekRow />
      <StreakTotals />
      <ActivityCalendar />
    </div>
  );
}

function WeekRow() {
  return (
    <ol className="mt-8 grid grid-cols-7 gap-2">
      {demoStreak.week.map((day, index) => (
        <WeekDay key={`${day.label}-${index}`} day={day} index={index} />
      ))}
    </ol>
  );
}

function WeekDay({ day, index }: { day: StreakDay; index: number }) {
  const ring = day.isToday ? "border-foreground" : "border-glass-edge";
  return (
    <li className="flex flex-col items-center gap-2">
      <span className={`relative flex aspect-square w-full items-center justify-center rounded-full border ${ring}`}>
        {day.isStudied && (
          <span className="scene-part scene-fill absolute inset-1 rounded-full bg-foreground" style={streakDaySlice(index)} />
        )}
      </span>
      <span className={`font-data text-2xs ${day.isToday ? "text-foreground" : "text-muted"}`}>
        {day.isToday ? "Hoy" : day.label}
      </span>
    </li>
  );
}

function StreakTotals() {
  return (
    <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-glass-edge pt-5">
      <div>
        <dt className="font-data text-xs text-muted">Mejor racha</dt>
        <dd className="mt-1 text-2xl font-medium">{demoStreak.best} días</dd>
      </div>
      <div>
        <dt className="font-data text-xs text-muted">Días activos</dt>
        <dd className="mt-1 text-2xl font-medium">{demoStreak.activeDays}</dd>
      </div>
    </dl>
  );
}

const levelStyles = ["bg-foreground/5", "bg-foreground/15", "bg-foreground/35", "bg-foreground/60", "bg-foreground/90"];

function ActivityCalendar() {
  return (
    <Glass className="mt-auto p-4">
      <p className="font-data text-xs text-muted">Este año</p>
      <div className="mt-3 grid grid-flow-col grid-rows-7 gap-1">
        {activityLevels.map((level, day) => (
          <span key={day} className={`aspect-square rounded-sm ${levelStyles[level]}`} />
        ))}
      </div>
    </Glass>
  );
}
