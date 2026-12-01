"use client";

import { useState } from "react";
import { Button } from "@/src/shared/ui/button";
import { DismissibleAlert } from "@/src/shared/ui/dismissible-alert";
import {
  addRoomMember,
  removeRoomMember,
  updateMemberRole,
  updateRoom,
} from "@/src/features/rooms/api/service";
import type {
  AddRoomMemberInput,
  AssignableRoomRole,
  RoomAccessSettings,
  RoomMember,
  StudyRoom,
} from "@/src/features/rooms/types";
import { ModalDialog } from "./modal-dialog";
import { RoomAccessSection } from "./room-access-section";
import { RoomAddMemberSection } from "./room-add-member-section";
import { type RoomActionFailure, tryRoomAction } from "@/src/features/rooms/api/room-errors";
import { RoomMembersSection } from "./room-members-section";
import { useRoomCandidates } from "@/src/features/rooms/hooks/use-room-candidates";
import { useRoomMembers } from "@/src/features/rooms/hooks/use-room-members";

interface RoomSharingDialogProps {
  /** Room whose access is shown; the dialog is open while it is set. */
  room: StudyRoom | null;
  onRoomChange: (room: StudyRoom) => void;
  onRoomGone: (roomId: string, message: string) => void;
  onDismiss: () => void;
}

const TITLE_ID = "room-sharing-title";

/** Owner: manages access and members. Any other member: read-only member list. */
export function RoomSharingDialog({
  room,
  onRoomChange,
  onRoomGone,
  onDismiss,
}: RoomSharingDialogProps) {
  const canManage = room?.role === "owner";
  const { members, setMembers, loadError } = useRoomMembers(room?.id);
  const {
    candidates,
    setCandidates,
    loadError: candidatesLoadError,
    refreshCandidates,
  } = useRoomCandidates(canManage ? room.id : undefined);
  const [alertMessage, setAlertMessage] = useState<string | null>(null);
  const [savingAccess, setSavingAccess] = useState(false);
  const [addingMember, setAddingMember] = useState(false);
  const [busyUserId, setBusyUserId] = useState<string | null>(null);
  const [removalUserId, setRemovalUserId] = useState<string | null>(null);

  const isLocked = savingAccess || addingMember || busyUserId !== null;

  function handleDismiss() {
    setAlertMessage(null);
    setRemovalUserId(null);
    onDismiss();
  }

  async function handleSaveAccess(target: StudyRoom, settings: RoomAccessSettings) {
    setSavingAccess(true);
    await runSharingAction(target, async () => {
      onRoomChange(await updateRoom(target.id, settings));
    });
    setSavingAccess(false);
  }

  async function handleAddMember(target: StudyRoom, input: AddRoomMemberInput) {
    setAddingMember(true);
    const failure = await runSharingAction(target, async () => {
      const added = await addRoomMember(target.id, input);
      setMembers((current) => current && [...current, added]);
      setCandidates((current) =>
        current && current.filter((c) => c.user_id !== added.user_id),
      );
      onRoomChange({ ...target, member_count: target.member_count + 1 });
    });
    setAddingMember(false);
    if (failure?.staleCandidate) refreshCandidates();
  }

  async function handleRoleChange(
    target: StudyRoom,
    member: RoomMember,
    role: AssignableRoomRole,
  ) {
    setBusyUserId(member.user_id);
    await runSharingAction(target, async () => {
      const updated = await updateMemberRole(target.id, member.user_id, role);
      setMembers((current) =>
        current && current.map((m) => (m.user_id === updated.user_id ? updated : m)),
      );
    });
    setBusyUserId(null);
  }

  async function handleConfirmRemoval(target: StudyRoom, member: RoomMember) {
    setBusyUserId(member.user_id);
    await runSharingAction(target, async () => {
      await removeRoomMember(target.id, member.user_id);
      setMembers((current) =>
        current && current.filter((m) => m.user_id !== member.user_id),
      );
      onRoomChange({ ...target, member_count: target.member_count - 1 });
      setRemovalUserId(null);
    });
    setBusyUserId(null);
  }

  async function runSharingAction(
    target: StudyRoom,
    action: () => Promise<void>,
  ): Promise<RoomActionFailure | null> {
    setAlertMessage(null);
    const failure = await tryRoomAction(action);
    if (!failure) return null;

    setAlertMessage(failure.message);
    if (failure.roomGone) onRoomGone(target.id, failure.message);
    return failure;
  }

  return (
    <ModalDialog
      open={room !== null}
      busy={isLocked}
      titleId={TITLE_ID}
      widthClass="max-w-lg"
      onDismiss={handleDismiss}
    >
      {room && (
        <>
          <h2 id={TITLE_ID} className="text-base font-semibold text-foreground">
            {canManage ? "Compartir sala" : "Miembros"}
          </h2>
          <p className="mt-1 text-sm text-muted">{room.name}</p>

          {alertMessage && (
            <div className="mt-4">
              <DismissibleAlert
                message={alertMessage}
                onDismiss={() => setAlertMessage(null)}
              />
            </div>
          )}

          {canManage && (
            <RoomAccessSection
              room={room}
              saving={savingAccess}
              onSave={(settings) => handleSaveAccess(room, settings)}
            />
          )}

          {canManage && (
            <RoomAddMemberSection
              candidates={candidates}
              loadError={candidatesLoadError}
              defaultRole={room.join_role}
              adding={addingMember}
              locked={isLocked}
              onAdd={(input) => handleAddMember(room, input)}
            />
          )}

          <RoomMembersSection
            members={members}
            loadError={loadError}
            canManage={canManage}
            locked={isLocked}
            busyUserId={busyUserId}
            removalUserId={removalUserId}
            onRoleChange={(member, role) => handleRoleChange(room, member, role)}
            onAskRemoval={(member) => setRemovalUserId(member.user_id)}
            onCancelRemoval={() => setRemovalUserId(null)}
            onConfirmRemoval={(member) => handleConfirmRemoval(room, member)}
          />

          <div className="mt-6 flex justify-end">
            <Button variant="secondary" onClick={onDismiss} disabled={isLocked}>
              Cerrar
            </Button>
          </div>
        </>
      )}
    </ModalDialog>
  );
}
