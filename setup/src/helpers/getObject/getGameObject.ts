import { SuiGrpcClient } from "@mysten/sui/grpc";
import { Game, GameOnChain } from "../../types/GameOnChain";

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
