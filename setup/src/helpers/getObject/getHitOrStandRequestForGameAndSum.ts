/*
 * This function
 * iterates over all of the owned objects of the admin
 * we skip iterating over the automatic pagination for the testing here
 * tries to find a HitRequest or StandRequest object for the given game id and player sum
 * to use it as argument for the hit/stand moveCall
 * It will be used only in this testing setup/ project, as it is computationally expensive
 * In the production back-end, the id of the HitRequest/StandRequest will be provided by the player (and then validated)
 */

import { SuiGrpcClient } from "@mysten/sui/grpc";
import { ADMIN_SECRET_KEY, PACKAGE_ADDRESS } from "../../config";
import { getAddress } from "../keypair/getAddress";
import { HitOrStandRequest } from "../../types/HitRequest";

interface GetHitOrStandRequestForGameAndSumProps {
  move: "hit" | "stand";
  gameId: string;
  playerSum: number;
  suiClient: SuiGrpcClient;
}

export const getHitOrStandRequestForGameAndSum = async ({
  move,
  gameId,
  playerSum,
  suiClient,
}: GetHitOrStandRequestForGameAndSumProps): Promise<string | undefined> => {
  const adminAddress = getAddress(ADMIN_SECRET_KEY);
  const objectType = move === "hit" ? "HitRequest" : "StandRequest";
  return suiClient
    .listOwnedObjects({
      owner: adminAddress,
      type: `${PACKAGE_ADDRESS}::single_player_blackjack::${objectType}`,
      include: {
        content: true,
      },
    })
    .then(async (resp) => {
      const hitOrStandRequest = resp.objects.find(({ content }) => {
        const { game_id, current_player_sum } =
          HitOrStandRequest.parse(content);
        return game_id === gameId && current_player_sum === playerSum;
      });
      return hitOrStandRequest?.objectId;
    })
    .catch((err) => {
      console.log(err);
      return undefined;
    });
};
