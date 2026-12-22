import { Game } from "@/__generated__/blackjack/single_player_blackjack";
import { GameOnChain } from "@/types/GameOnChain";
import { SuiGrpcClient } from "@mysten/sui/grpc";

interface GetGameObjectProps {
  suiClient: SuiGrpcClient;
  gameId: string;
}
export const getGameObject = async ({
  suiClient,
  gameId,
}: GetGameObjectProps): Promise<GameOnChain> => {
  const { object } = await suiClient.getObject({
    objectId: gameId,
    include: { content: true },
  });
  return Game.parse(object.content);
};
