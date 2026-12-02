import { roleLabels } from "@/src/features/rooms/components/room-options";
import { Avatar } from "@/src/shared/ui/avatar";
import { Glass } from "@/src/shared/ui/glass";
import { ScrollScene } from "@/src/shared/ui/scroll-scene";
import { demoRoom, type RoomMemberDemo } from "../demo-content";
import { SectionGlow } from "@/src/shared/ui/section-glow";
import { WhiteboardSketch } from "./whiteboard-sketch";

export function RoomsSection() {
  return (
    <section aria-labelledby="rooms-title" className="relative isolate mx-auto max-w-6xl px-6 py-20 lg:py-24">
      <h2
        id="rooms-title"
        className="max-w-2xl text-balance text-4xl font-medium leading-display tracking-display sm:text-5xl lg:text-6xl"
      >
        Estudia en equipo.
        <span className="block text-muted">En la misma pizarra.</span>
      </h2>
      <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
        Crea una sala, agrega a tu grupo y dibujen juntos en tiempo real. Tú decides quién edita y quién solo mira.
      </p>
      <ScrollScene kind="cover" className="relative mt-16">
        <SectionGlow className="left-1/3 top-1/2 -translate-x-1/2 -translate-y-1/2" />
        <figure className="flex flex-col gap-4">
          <RoomPreview />
          <figcaption className="text-center font-data text-xs text-muted">Contenido de ejemplo</figcaption>
        </figure>
      </ScrollScene>
    </section>
  );
}

function RoomPreview() {
  return (
    <Glass className="overflow-hidden">
      <RoomHeader />
      <div className="grid border-t border-glass-edge lg:grid-cols-3">
        <Whiteboard />
        <MemberList />
      </div>
    </Glass>
  );
}

function RoomHeader() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
      <div className="flex items-baseline gap-3">
        <p className="text-lg font-medium">{demoRoom.name}</p>
        <p className="font-data text-xs text-muted">{demoRoom.visibility}</p>
      </div>
      <p className="flex items-center gap-2 font-data text-xs text-muted">
        <span className="size-2 rounded-full bg-foreground" />
        Conectado
      </p>
    </div>
  );
}

function Whiteboard() {
  return (
    <div className="bg-surface/60 p-6 lg:col-span-2">
      <WhiteboardSketch />
    </div>
  );
}

function MemberList() {
  return (
    <div className="border-t border-glass-edge p-6 lg:border-l lg:border-t-0">
      <p className="font-data text-xs text-muted">{demoRoom.members.length} personas en la sala</p>
      <ul className="mt-5 flex flex-col gap-4">
        {demoRoom.members.map((member) => (
          <MemberRow key={member.name} member={member} />
        ))}
      </ul>
    </div>
  );
}

function MemberRow({ member }: { member: RoomMemberDemo }) {
  return (
    <li className="flex items-center gap-3">
      <Avatar initials={member.initials} name={member.name} />
      <div className="min-w-0">
        <p className="truncate text-sm font-medium">{member.name}</p>
        <p className="text-xs text-muted">
          {roleLabels[member.role]}
          {member.isDrawing && " · dibujando"}
        </p>
      </div>
    </li>
  );
}
