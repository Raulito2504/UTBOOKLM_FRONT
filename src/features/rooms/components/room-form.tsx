"use client";

import { type SubmitEvent, useState } from "react";
import { Button } from "@/src/shared/ui/button";
import { Input } from "@/src/shared/ui/input";
import type {
  AssignableRoomRole,
  CreateRoomRequest,
  RoomVisibility,
  StudyRoom,
} from "@/src/features/rooms/types";
import { RoomAccessFields } from "./room-access-fields";

interface RoomFormProps {
  /** Room being edited; when absent the form creates a new room. */
  room?: StudyRoom;
  pending: boolean;
  onSubmit: (values: CreateRoomRequest) => void;
}

const formCopy = {
  create: {
    title: "Nueva sala",
    submit: "Crear sala",
    submitting: "Creando...",
  },
  edit: {
    title: "Editar sala",
    submit: "Guardar cambios",
    submitting: "Guardando...",
  },
};

export function RoomForm({ room, pending, onSubmit }: RoomFormProps) {
  const copy = room ? formCopy.edit : formCopy.create;

  const [name, setName] = useState(room?.name ?? "");
  const [description, setDescription] = useState(room?.description ?? "");
  const [visibility, setVisibility] = useState<RoomVisibility>(
    room?.visibility ?? "public",
  );
  const [joinRole, setJoinRole] = useState<AssignableRoomRole>(
    room?.join_role ?? "reader",
  );

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim()) return;

    onSubmit({
      name: name.trim(),
      description: description.trim(),
      visibility,
      join_role: joinRole,
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-8 rounded-xl border border-border bg-card p-6 shadow-sm"
    >
      <h2 className="text-sm font-semibold text-foreground">{copy.title}</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Input
            label="Nombre"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Repaso — Parcial 2"
            required
          />
        </div>
        <RoomAccessFields
          visibility={visibility}
          joinRole={joinRole}
          disabled={pending}
          onVisibilityChange={setVisibility}
          onJoinRoleChange={setJoinRole}
        />
        <div className="sm:col-span-2">
          <label className="text-sm font-medium text-foreground">
            Descripción
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={2}
            placeholder="Objetivo de la sesión colaborativa..."
            className="mt-1.5 w-full rounded-lg border border-border bg-card px-3.5 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>
      <Button type="submit" className="mt-4" disabled={pending}>
        {pending ? copy.submitting : copy.submit}
      </Button>
    </form>
  );
}
