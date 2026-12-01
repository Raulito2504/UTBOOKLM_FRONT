import type { AssignableRoomRole, RoomVisibility } from "@/src/features/rooms/types";
import { assignableRoleOptions, visibilityOptions } from "./room-options";
import { SelectField } from "./select-field";

interface RoomAccessFieldsProps {
  visibility: RoomVisibility;
  joinRole: AssignableRoomRole;
  disabled?: boolean;
  onVisibilityChange: (visibility: RoomVisibility) => void;
  onJoinRoleChange: (joinRole: AssignableRoomRole) => void;
}

/** The two "who can enter and as what" fields, shared by the form and the share dialog. */
export function RoomAccessFields({
  visibility,
  joinRole,
  disabled = false,
  onVisibilityChange,
  onJoinRoleChange,
}: RoomAccessFieldsProps) {
  return (
    <>
      <SelectField
        label="Visibilidad"
        value={visibility}
        options={visibilityOptions}
        onChange={onVisibilityChange}
        disabled={disabled}
      />
      <SelectField
        label="Quien se una entra como"
        value={joinRole}
        options={assignableRoleOptions}
        onChange={onJoinRoleChange}
        disabled={disabled}
      />
    </>
  );
}
