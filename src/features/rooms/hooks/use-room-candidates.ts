import { useEffect, useState } from "react";
import { listRoomCandidates } from "@/src/features/rooms/api/service";
import type { RoomCandidate } from "@/src/features/rooms/types";
import { tryRoomAction } from "@/src/features/rooms/api/room-errors";

/**
 * Loads the people `roomId` can still add and clears them when the room
 * changes or closes (`undefined`). `candidates` stays `null` while loading;
 * `refreshCandidates` loads them again.
 */
export function useRoomCandidates(roomId: string | undefined) {
  const [candidates, setCandidates] = useState<RoomCandidate[] | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [refreshCount, setRefreshCount] = useState(0);

  useEffect(() => {
    if (!roomId) return;

    let isStale = false;
    void loadCandidates(roomId);

    return () => {
      isStale = true;
      setCandidates(null);
      setLoadError(null);
    };

    async function loadCandidates(id: string) {
      const failure = await tryRoomAction(async () => {
        const response = await listRoomCandidates(id);
        if (!isStale) setCandidates(response.items);
      });
      if (failure && !isStale) setLoadError(failure.message);
    }
  }, [roomId, refreshCount]);

  function refreshCandidates() {
    setRefreshCount((count) => count + 1);
  }

  return { candidates, setCandidates, loadError, refreshCandidates };
}
