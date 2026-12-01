import { RoomBoardView } from "@/src/components/rooms/board/room-board-view";

export default async function RoomBoardPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <RoomBoardView roomId={id} />;
}
