import { useEffect, useState } from "react";
import { getRoom } from "@/src/features/rooms/api/service";
import type { StudyRoom } from "@/src/features/rooms/types";
import { tryRoomAction } from "@/src/features/rooms/api/room-errors";

/**
 * Loads the room behind the board. It stays `null` while loading or if the
 * request fails: the board itself reports a missing room or membership.
 */
export function useRoomDetails(roomId: string): StudyRoom | null {
  const [room, setRoom] = useState<StudyRoom | null>(null);

  useEffect(() => {
    let isStale = false;
    void loadRoom();

    return () => {
      isStale = true;
    };

    async function loadRoom() {
      await tryRoomAction(async () => {
        const loaded = await getRoom(roomId);
        if (!isStale) setRoom(loaded);
      });
    }
  }, [roomId]);

  return room;
}
