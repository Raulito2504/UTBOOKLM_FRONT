import type { AssignableRoomRole, RoomMember } from "@/src/features/rooms/types";
import { RoomMemberRow } from "./room-member-row";

interface RoomMembersSectionProps {
  /** `null` while the list is loading. */
  members: RoomMember[] | null;
  loadError: string | null;
  canManage: boolean;
  locked: boolean;
  busyUserId: string | null;
  removalUserId: string | null;
  onRoleChange: (member: RoomMember, role: AssignableRoomRole) => void;
  onAskRemoval: (member: RoomMember) => void;
  onCancelRemoval: () => void;
  onConfirmRemoval: (member: RoomMember) => void;
}

export function RoomMembersSection({
  members,
  loadError,
  canManage,
  locked,
  busyUserId,
  removalUserId,
  onRoleChange,
  onAskRemoval,
  onCancelRemoval,
  onConfirmRemoval,
}: RoomMembersSectionProps) {
  return (
    <section className="mt-6">
      <h3 className="text-sm font-semibold text-foreground">
        Personas con acceso
      </h3>
      {loadError ? (
        <p role="alert" className="mt-3 text-sm text-red-700">
          {loadError}
        </p>
      ) : members === null ? (
        <p role="status" className="mt-3 text-sm text-muted">
          Cargando miembros...
        </p>
      ) : (
        <ul className="mt-1 divide-y divide-border">
          {members.map((member) => (
            <RoomMemberRow
              key={member.user_id}
              member={member}
              canManage={canManage}
              locked={locked}
              busy={busyUserId === member.user_id}
              confirmingRemoval={removalUserId === member.user_id}
              onRoleChange={onRoleChange}
              onAskRemoval={onAskRemoval}
              onCancelRemoval={onCancelRemoval}
              onConfirmRemoval={onConfirmRemoval}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
