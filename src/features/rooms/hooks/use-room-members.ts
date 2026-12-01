import { useEffect, useState } from "react";
import { listRoomMembers } from "@/src/features/rooms/api/service";
import type { RoomMember } from "@/src/features/rooms/types";
import { tryRoomAction } from "@/src/features/rooms/api/room-errors";

/**
 * Loads the member list of `roomId` and clears it when the room changes or
 * closes (`undefined`). `members` stays `null` while loading.
 */
export function useRoomMembers(roomId: string | undefined) {
  const [members, setMembers] = useState<RoomMember[] | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    if (!roomId) return;

    let isStale = false;
    void loadMembers(roomId);

    return () => {
      isStale = true;
      setMembers(null);
      setLoadError(null);
    };

    async function loadMembers(id: string) {
      const failure = await tryRoomAction(async () => {
        const response = await listRoomMembers(id);
        if (!isStale) setMembers(response.items);
      });
      if (failure && !isStale) setLoadError(failure.message);
    }
  }, [roomId]);

  return { members, setMembers, loadError };
}
