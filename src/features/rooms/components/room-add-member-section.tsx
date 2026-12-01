"use client";

import { useState } from "react";
import { Button } from "@/src/shared/ui/button";
import type {
  AddRoomMemberInput,
  AssignableRoomRole,
  RoomCandidate,
} from "@/src/features/rooms/types";
import { assignableRoleOptions } from "./room-options";
import { SelectField, type SelectOption } from "./select-field";

const NO_SELECTION = "";
const NO_SELECTION_OPTION: SelectOption<string> = {
  value: NO_SELECTION,
  label: "Selecciona una persona",
};

interface RoomAddMemberSectionProps {
  /** `null` while the list is loading. */
  candidates: RoomCandidate[] | null;
  loadError: string | null;
  /** Role preselected for whoever the owner adds (the room's join role). */
  defaultRole: AssignableRoomRole;
  /** The add request of this section is in flight. */
  adding: boolean;
  /** Some request of the dialog is in flight, so every control waits. */
  locked: boolean;
  onAdd: (input: AddRoomMemberInput) => void;
}

type AddMemberFormProps = Omit<
  RoomAddMemberSectionProps,
  "loadError" | "candidates"
> & { candidates: RoomCandidate[] };

export function RoomAddMemberSection(props: RoomAddMemberSectionProps) {
  return (
    <section className="mt-6">
      <h3 className="text-sm font-semibold text-foreground">Agregar personas</h3>
      <SectionBody {...props} />
    </section>
  );
}

function SectionBody({
  loadError,
  candidates,
  ...formProps
}: RoomAddMemberSectionProps) {
  if (loadError) {
    return (
      <p role="alert" className="mt-3 text-sm text-red-700">
        {loadError}
      </p>
    );
  }
  if (candidates === null) {
    return (
      <p role="status" className="mt-3 text-sm text-muted">
        Cargando personas...
      </p>
    );
  }
  if (candidates.length === 0) return <NoCandidatesHint />;

  return <AddMemberForm candidates={candidates} {...formProps} />;
}

function NoCandidatesHint() {
  return (
    <div className="mt-3">
      <p className="text-sm text-foreground">
        Todos en tu organización ya están en la sala
      </p>
      <p className="mt-1 text-xs text-muted">
        Para traer gente nueva a la organización, usa el botón &quot;Invitar&quot;
        en Salas.
      </p>
    </div>
  );
}

function AddMemberForm({
  candidates,
  defaultRole,
  adding,
  locked,
  onAdd,
}: AddMemberFormProps) {
  const [pickedUserId, setPickedUserId] = useState(NO_SELECTION);
  const [pickedRole, setPickedRole] = useState<AssignableRoomRole | null>(null);

  // The pick lapses by itself once its candidate leaves the list (added, or
  // refreshed away), and the role follows the room's join role until chosen.
  const userId = candidates.some((c) => c.user_id === pickedUserId)
    ? pickedUserId
    : NO_SELECTION;
  const role = pickedRole ?? defaultRole;
  const candidateOptions = [NO_SELECTION_OPTION, ...candidates.map(toOption)];

  return (
    <>
      <div className="mt-3 grid gap-4 sm:grid-cols-2">
        <SelectField
          label="Persona"
          value={userId}
          options={candidateOptions}
          onChange={setPickedUserId}
          disabled={locked}
        />
        <SelectField
          label="Rol"
          value={role}
          options={assignableRoleOptions}
          onChange={setPickedRole}
          disabled={locked}
        />
      </div>
      <Button
        className="mt-4"
        onClick={() => onAdd({ userId, role })}
        disabled={locked || userId === NO_SELECTION}
      >
        {adding ? "Agregando..." : "Agregar"}
      </Button>
    </>
  );
}

function toOption(candidate: RoomCandidate): SelectOption<string> {
  return {
    value: candidate.user_id,
    label: `${candidate.name} (${candidate.email})`,
  };
}
