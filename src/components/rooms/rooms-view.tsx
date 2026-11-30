"use client";

import { useCallback, useEffect, useState } from "react";
import { PageHeader } from "@/src/components/ui/page-header";
import { Button } from "@/src/components/ui/button";
import { ApiError } from "@/src/lib/api/client";
import {
  createRoom,
  deleteRoom,
  joinRoom,
  listRooms,
  updateRoom,
} from "@/src/services/rooms";
import type { CreateRoomRequest, StudyRoom } from "@/src/types/rooms";
import { DeleteRoomDialog } from "./delete-room-dialog";
import { RoomCard } from "./room-card";
import { RoomForm } from "./room-form";

type FormState =
  | { mode: "closed" }
  | { mode: "create" }
  | { mode: "edit"; room: StudyRoom };

const FORM_CLOSED: FormState = { mode: "closed" };
const GENERIC_ROOM_ERROR = "No se pudo completar la acción. Intenta de nuevo.";

export function RoomsView() {
  const [rooms, setRooms] = useState<StudyRoom[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "mine" | "public">("all");

  const [formState, setFormState] = useState<FormState>(FORM_CLOSED);
  const [savingForm, setSavingForm] = useState(false);
  const [joiningRoomId, setJoiningRoomId] = useState<string | null>(null);
  const [roomToDelete, setRoomToDelete] = useState<StudyRoom | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [alertMessage, setAlertMessage] = useState<string | null>(null);

  const loadRooms = useCallback(async () => {
    setLoading(true);
    try {
      const response = await listRooms();
      setRooms(response.items);
      setError(null);
    } catch {
      setError("Las salas colaborativas aún no están disponibles en el backend.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => void loadRooms(), 0);
    return () => window.clearTimeout(timer);
  }, [loadRooms]);

  function toggleForm() {
    setFormState((current) =>
      current.mode === "closed" ? { mode: "create" } : FORM_CLOSED,
    );
  }

  async function handleSubmitForm(values: CreateRoomRequest) {
    setSavingForm(true);
    if (formState.mode === "edit") {
      await saveRoom(formState.room.id, values);
    } else {
      await createNewRoom(values);
    }
    setSavingForm(false);
  }

  async function createNewRoom(values: CreateRoomRequest) {
    await runRoomAction(async () => {
      const room = await createRoom(values);
      setRooms((prev) => [room, ...prev]);
      setFormState(FORM_CLOSED);
    });
  }

  async function saveRoom(id: string, values: CreateRoomRequest) {
    await runRoomAction(async () => {
      replaceRoom(await updateRoom(id, values));
      setFormState(FORM_CLOSED);
    }, id);
  }

  async function handleJoin(room: StudyRoom) {
    setJoiningRoomId(room.id);
    await runRoomAction(async () => replaceRoom(await joinRoom(room.id)), room.id);
    setJoiningRoomId(null);
  }

  async function handleConfirmDelete() {
    if (!roomToDelete) return;

    const { id } = roomToDelete;
    setDeleting(true);
    await runRoomAction(async () => {
      await deleteRoom(id);
      removeRoom(id);
    }, id);
    setDeleting(false);
    setRoomToDelete(null);
  }

  /**
   * Runs one user action, clearing the previous alert first. `roomId` is the
   * room the action targets: when the backend says it no longer exists, it is
   * dropped from the list.
   */
  async function runRoomAction(action: () => Promise<void>, roomId?: string) {
    setAlertMessage(null);
    try {
      await action();
    } catch (actionError) {
      setAlertMessage(describeRoomError(actionError));
      if (roomId && isRoomNotFound(actionError)) removeRoom(roomId);
    }
  }

  function replaceRoom(updated: StudyRoom) {
    setRooms((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
  }

  function removeRoom(id: string) {
    setRooms((prev) => prev.filter((r) => r.id !== id));
    setFormState((current) =>
      current.mode === "edit" && current.room.id === id ? FORM_CLOSED : current,
    );
  }

  const filtered = rooms.filter((room) => {
    if (filter === "mine") return room.is_member;
    if (filter === "public") return room.visibility === "public";
    return true;
  });

  const editedRoom = formState.mode === "edit" ? formState.room : undefined;

  return (
    <div>
      <PageHeader
        title="Salas de estudio"
        description="Pizarras colaborativas en tiempo real con control de roles: propietario, editor y lector."
        action={
          <Button onClick={toggleForm}>
            {formState.mode === "closed" ? "Crear sala" : "Cancelar"}
          </Button>
        }
      />

      {formState.mode !== "closed" && (
        <RoomForm
          key={editedRoom?.id ?? "create"}
          room={editedRoom}
          pending={savingForm}
          onSubmit={handleSubmitForm}
        />
      )}

      <div className="mb-6 flex gap-2">
        {(["all", "mine", "public"] as const).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
              filter === f
                ? "bg-primary-light text-primary"
                : "text-muted hover:bg-slate-100"
            }`}
          >
            {f === "all" ? "Todas" : f === "mine" ? "Mis salas" : "Públicas"}
          </button>
        ))}
      </div>

      {alertMessage && (
        <DismissibleAlert
          message={alertMessage}
          onDismiss={() => setAlertMessage(null)}
        />
      )}

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-40 animate-pulse rounded-xl bg-slate-200" />
          ))}
        </div>
      ) : error ? (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-8 text-center">
          <p className="text-sm text-amber-800">{error}</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-xl border border-border bg-card p-8 text-center">
          <p className="text-sm text-muted">
            No hay salas que coincidan con el filtro seleccionado.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {filtered.map((room) => (
            <RoomCard
              key={room.id}
              room={room}
              joining={joiningRoomId === room.id}
              onJoin={handleJoin}
              onEdit={(target) => setFormState({ mode: "edit", room: target })}
              onDelete={setRoomToDelete}
            />
          ))}
        </div>
      )}

      <DeleteRoomDialog
        room={roomToDelete}
        deleting={deleting}
        onConfirm={handleConfirmDelete}
        onDismiss={() => setRoomToDelete(null)}
      />
    </div>
  );
}

function DismissibleAlert({
  message,
  onDismiss,
}: {
  message: string;
  onDismiss: () => void;
}) {
  return (
    <div
      role="alert"
      className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-700"
    >
      <p>{message}</p>
      <button
        type="button"
        aria-label="Cerrar aviso"
        onClick={onDismiss}
        className="rounded-lg px-2 text-lg leading-none hover:bg-red-100"
      >
        <span aria-hidden="true">×</span>
      </button>
    </div>
  );
}

function isRoomNotFound(error: unknown): boolean {
  return (
    error instanceof ApiError &&
    (error.status === 404 || error.errorCode === "room_not_found")
  );
}

function describeRoomError(error: unknown): string {
  if (isRoomNotFound(error)) return "La sala ya no existe.";
  if (!(error instanceof ApiError)) return GENERIC_ROOM_ERROR;

  if (error.errorCode === "room_full") return "La sala está llena.";
  if (error.errorCode === "room_forbidden") {
    return "Solo el propietario puede hacer esto.";
  }
  if (error.status === 422) return "Revisa el nombre (1 a 255 caracteres).";
  return GENERIC_ROOM_ERROR;
}
