import { Badge } from "@/src/shared/ui/badge";
import { Button } from "@/src/shared/ui/button";
import type { AssignableRoomRole, RoomMember } from "@/src/features/rooms/types";
import {
  assignableRoleOptions,
  isAssignableRole,
  roleLabels,
} from "./room-options";
import { SelectField } from "./select-field";

interface RoomMemberRowProps {
  member: RoomMember;
  /** Shows the role select and the remove button (owner viewing a non-owner). */
  canManage: boolean;
  /** Some request of the dialog is in flight, so every control waits. */
  locked: boolean;
  /** The in-flight request targets this member. */
  busy: boolean;
  confirmingRemoval: boolean;
  onRoleChange: (member: RoomMember, role: AssignableRoomRole) => void;
  onAskRemoval: (member: RoomMember) => void;
  onCancelRemoval: () => void;
  onConfirmRemoval: (member: RoomMember) => void;
}

export function RoomMemberRow({
  member,
  canManage,
  locked,
  busy,
  confirmingRemoval,
  onRoleChange,
  onAskRemoval,
  onCancelRemoval,
  onConfirmRemoval,
}: RoomMemberRowProps) {
  const manageableRole =
    canManage && isAssignableRole(member.role) ? member.role : null;

  return (
    <li className="py-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-foreground">
            {member.name}
          </p>
          <p className="truncate text-xs text-muted">{member.email}</p>
        </div>
        {manageableRole ? (
          <div className="flex items-center gap-2">
            <SelectField
              label={`Rol de ${member.name}`}
              hideLabel
              value={manageableRole}
              options={assignableRoleOptions}
              onChange={(role) => onRoleChange(member, role)}
              disabled={locked}
            />
            <Button
              variant="ghost"
              className="text-error hover:bg-red-50"
              onClick={() => onAskRemoval(member)}
              disabled={locked}
            >
              Quitar
            </Button>
          </div>
        ) : (
          <Badge variant={member.role === "owner" ? "primary" : "success"}>
            {roleLabels[member.role]}
          </Badge>
        )}
      </div>

      {manageableRole && confirmingRemoval && (
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-red-50 px-3 py-2">
          <p className="text-sm text-red-700">
            ¿Quitar a {member.name} de la sala?
          </p>
          <div className="flex gap-2">
            <Button variant="secondary" onClick={onCancelRemoval} disabled={locked}>
              Cancelar
            </Button>
            <Button
              variant="ghost"
              className="text-error hover:bg-red-100"
              onClick={() => onConfirmRemoval(member)}
              disabled={locked}
            >
              {busy ? "Quitando..." : "Quitar"}
            </Button>
          </div>
        </div>
      )}
    </li>
  );
}
