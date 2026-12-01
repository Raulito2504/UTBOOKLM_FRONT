import type {
  AssignableRoomRole,
  RoomRole,
  RoomVisibility,
} from "@/src/features/rooms/types";
import type { SelectOption } from "./select-field";

export const roleLabels: Record<RoomRole, string> = {
  owner: "Propietario",
  editor: "Editor",
  reader: "Lector",
};

export const assignableRoleOptions: SelectOption<AssignableRoomRole>[] = [
  { value: "editor", label: roleLabels.editor },
  { value: "reader", label: roleLabels.reader },
];

export const visibilityOptions: SelectOption<RoomVisibility>[] = [
  { value: "public", label: "Pública en la organización" },
  { value: "private", label: "Privada" },
];

export function isAssignableRole(role: RoomRole): role is AssignableRoomRole {
  return role !== "owner";
}
