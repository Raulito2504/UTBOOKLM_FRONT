"use client";

import { useState } from "react";
import { Button } from "@/src/shared/ui/button";
import type { RoomAccessSettings, StudyRoom } from "@/src/features/rooms/types";
import { RoomAccessFields } from "./room-access-fields";

interface RoomAccessSectionProps {
  room: StudyRoom;
  saving: boolean;
  onSave: (settings: RoomAccessSettings) => void;
}

export function RoomAccessSection({
  room,
  saving,
  onSave,
}: RoomAccessSectionProps) {
  const [visibility, setVisibility] = useState(room.visibility);
  const [joinRole, setJoinRole] = useState(room.join_role);

  const hasChanges =
    visibility !== room.visibility || joinRole !== room.join_role;

  return (
    <section className="mt-4">
      <h3 className="text-sm font-semibold text-foreground">Acceso general</h3>
      <div className="mt-3 grid gap-4 sm:grid-cols-2">
        <RoomAccessFields
          visibility={visibility}
          joinRole={joinRole}
          disabled={saving}
          onVisibilityChange={setVisibility}
          onJoinRoleChange={setJoinRole}
        />
      </div>
      <Button
        className="mt-4"
        onClick={() => onSave({ visibility, join_role: joinRole })}
        disabled={saving || !hasChanges}
      >
        {saving ? "Guardando..." : "Guardar acceso"}
      </Button>
    </section>
  );
}
