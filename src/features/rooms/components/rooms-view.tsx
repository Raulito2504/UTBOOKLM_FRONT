"use client";

import { useCallback, useEffect, useState } from "react";
import { PageHeader } from "@/src/shared/ui/page-header";
import { Button } from "@/src/shared/ui/button";
import { DismissibleAlert } from "@/src/shared/ui/dismissible-alert";
import {
  createRoom,
  deleteRoom,
  joinRoom,
  leaveRoom,
  listRooms,
  updateRoom,
} from "@/src/features/rooms/api/service";
import type { CreateRoomRequest, StudyRoom } from "@/src/features/rooms/types";
import { ConfirmRoomDialog, type RoomConfirmation } from "./confirm-room-dialog";
import { RoomCard } from "./room-card";
import { InviteMemberPanel } from "./invite-member-panel";
import { RoomForm } from "./room-form";
import { tryRoomAction } from "@/src/features/rooms/api/room-errors";
import { RoomSharingDialog } from "./room-sharing-dialog";

type FormState =
  | { mode: "closed" }
  | { mode: "create" }
  | { mode: "edit"; room: StudyRoom };

const FORM_CLOSED: FormState = { mode: "closed" };

export function RoomsView() {
  const [rooms, setRooms] = useState<StudyRoom[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "mine" | "public">("all");

  const [formState, setFormState] = useState<FormState>(FORM_CLOSED);
  const [savingForm, setSavingForm] = useState(false);
  const [joiningRoomId, setJoiningRoomId] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<RoomConfirmation | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [sharedRoomId, setSharedRoomId] = useState<string | null>(null);
  const [alertMessage, setAlertMessage] = useState<string | null>(null);
  const [inviteOpen, setInviteOpen] = useState(false);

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

  async function handleConfirm() {
    if (!confirmation) return;

    const { room } = confirmation;
    setConfirming(true);
    await runRoomAction(() => performConfirmed(confirmation), room.id);
    setConfirming(false);
    setConfirmation(null);
  }

  async function performConfirmed({ kind, room }: RoomConfirmation) {
    if (kind === "delete") {
      await deleteRoom(room.id);
      removeRoom(room.id);
      return;
    }
    await leaveRoom(room.id);
    forgetMembership(room);
  }

  /** A public room stays listed as not joined; a private one is no longer visible. */
  function forgetMembership(room: StudyRoom) {
    if (room.visibility === "private") {
      removeRoom(room.id);
      return;
    }
    replaceRoom({
      ...room,
      is_member: false,
      role: null,
      member_count: room.member_count - 1,
    });
  }

  function handleRoomGoneWhileSharing(roomId: string, message: string) {
    setAlertMessage(message);
    removeRoom(roomId);
  }

  /**
   * Runs one user action, clearing the previous alert first. `roomId` is the
   * room the action targets: when the backend says it no longer exists, it is
   * dropped from the list.
   */
  async function runRoomAction(action: () => Promise<void>, roomId?: string) {
    setAlertMessage(null);
    const failure = await tryRoomAction(action);
    if (!failure) return;

    setAlertMessage(failure.message);
    if (roomId && failure.roomGone) removeRoom(roomId);
  }

  function replaceRoom(updated: StudyRoom) {
    setRooms((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
  }

  function removeRoom(id: string) {
    setRooms((prev) => prev.filter((r) => r.id !== id));
    setFormState((current) =>
      current.mode === "edit" && current.room.id === id ? FORM_CLOSED : current,
    );
    setSharedRoomId((current) => (current === id ? null : current));
  }

  const filtered = rooms.filter((room) => {
    if (filter === "mine") return room.is_member;
    if (filter === "public") return room.visibility === "public";
    return true;
  });

  const editedRoom = formState.mode === "edit" ? formState.room : undefined;
  const sharedRoom = rooms.find((room) => room.id === sharedRoomId) ?? null;

  return (
    <div>
      <PageHeader
        title="Salas de estudio"
        description="Pizarras colaborativas en tiempo real con control de roles: propietario, editor y lector."
        action={
          <div className="flex gap-2">
            <Button variant="secondary" onClick={() => setInviteOpen((open) => !open)}>
              Invitar
            </Button>
            <Button onClick={toggleForm}>
              {formState.mode === "closed" ? "Crear sala" : "Cancelar"}
            </Button>
          </div>
        }
      />

      {inviteOpen && <InviteMemberPanel />}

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
              onDelete={(target) =>
                setConfirmation({ kind: "delete", room: target })
              }
              onOpenSharing={(target) => setSharedRoomId(target.id)}
              onLeave={(target) => setConfirmation({ kind: "leave", room: target })}
            />
          ))}
        </div>
      )}

      <ConfirmRoomDialog
        confirmation={confirmation}
        busy={confirming}
        onConfirm={handleConfirm}
        onDismiss={() => setConfirmation(null)}
      />

      <RoomSharingDialog
        room={sharedRoom}
        onRoomChange={replaceRoom}
        onRoomGone={handleRoomGoneWhileSharing}
        onDismiss={() => setSharedRoomId(null)}
      />
    </div>
  );
}
