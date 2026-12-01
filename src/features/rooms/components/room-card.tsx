import Link from "next/link";

import { Badge } from "@/src/shared/ui/badge";
import { Button } from "@/src/shared/ui/button";
import type { StudyRoom } from "@/src/features/rooms/types";

import { roleLabels } from "./room-options";

interface RoomCardProps {
  room: StudyRoom;
  joining: boolean;
  onJoin: (room: StudyRoom) => void;
  onEdit: (room: StudyRoom) => void;
  onDelete: (room: StudyRoom) => void;
  /** Opens the share dialog (owner) or the read-only member list (others). */
  onOpenSharing: (room: StudyRoom) => void;
  onLeave: (room: StudyRoom) => void;
}

export function RoomCard({
  room,
  joining,
  onJoin,
  onEdit,
  onDelete,
  onOpenSharing,
  onLeave,
}: RoomCardProps) {
  return (
    <article className="flex flex-col rounded-xl border border-border bg-card p-5 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-semibold text-foreground">{room.name}</h3>
          <p className="mt-1 line-clamp-2 text-sm text-muted">
            {room.description}
          </p>
        </div>
        <Badge variant={room.visibility === "public" ? "primary" : "default"}>
          {room.visibility === "public" ? "Pública" : "Privada"}
        </Badge>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-muted">
        <span>
          {room.member_count}/{room.max_members} miembros
        </span>
        {room.role && <Badge variant="success">{roleLabels[room.role]}</Badge>}
        <span>· {formatDate(room.created_at)}</span>
      </div>

      <div className="mt-auto flex flex-wrap gap-2 pt-4">
        {room.is_member ? (
          <>
            <Link href={`/rooms/${room.id}/board`} className="flex-1">
              <Button variant="primary" className="w-full">
                Entrar a la pizarra
              </Button>
            </Link>
            {room.role === "owner" ? (
              <OwnerActions
                room={room}
                onOpenSharing={onOpenSharing}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ) : (
              <MemberActions
                room={room}
                onOpenSharing={onOpenSharing}
                onLeave={onLeave}
              />
            )}
          </>
        ) : (
          <Button
            variant="secondary"
            fullWidth
            onClick={() => onJoin(room)}
            disabled={joining}
          >
            {joining ? "Uniéndose..." : "Unirse a la sala"}
          </Button>
        )}
      </div>
    </article>
  );
}

function OwnerActions({
  room,
  onOpenSharing,
  onEdit,
  onDelete,
}: Pick<RoomCardProps, "room" | "onOpenSharing" | "onEdit" | "onDelete">) {
  return (
    <>
      <Button variant="secondary" onClick={() => onOpenSharing(room)}>
        Compartir
      </Button>
      <Button variant="secondary" onClick={() => onEdit(room)}>
        Editar
      </Button>
      <Button
        variant="ghost"
        className="text-error"
        onClick={() => onDelete(room)}
      >
        Eliminar
      </Button>
    </>
  );
}

function MemberActions({
  room,
  onOpenSharing,
  onLeave,
}: Pick<RoomCardProps, "room" | "onOpenSharing" | "onLeave">) {
  return (
    <>
      <Button variant="secondary" onClick={() => onOpenSharing(room)}>
        Miembros
      </Button>
      <Button
        variant="ghost"
        className="text-error"
        onClick={() => onLeave(room)}
      >
        Salir de la sala
      </Button>
    </>
  );
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("es-MX", {
    day: "numeric",
    month: "short",
  });
}
