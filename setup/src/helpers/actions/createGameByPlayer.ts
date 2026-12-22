import { SuiGrpcClient } from "@mysten/sui/grpc";
import { Transaction } from "@mysten/sui/transactions";
import { getKeypair } from "../keypair/getKeyPair";
import { executeTransaction } from "../general/executeTransaction";
import { getCreatedObjectId } from "../general/getCreatedObjectId";
import { PACKAGE_ADDRESS } from "../../config";
import { MIST_PER_SUI } from "@mysten/sui/utils";

interface CreateGameByPlayerProps {
  suiClient: SuiGrpcClient;
  playerSecretKey: string;
  houseDataId: string;
}

export const createGameByPlayer = async ({
  suiClient,
  playerSecretKey,
  houseDataId,
}: CreateGameByPlayerProps): Promise<string | undefined> => {
  const playerKeypair = getKeypair(playerSecretKey);
  const playerAddress = playerKeypair.getPublicKey().toSuiAddress();
  console.log(`Creating game for player ${playerAddress} ...`);

  const tx = new Transaction();
  const betAmountCoin = tx.splitCoins(tx.gas, [tx.pure.u64(0.2 * Number(MIST_PER_SUI))]);

  tx.moveCall({
    target: `${PACKAGE_ADDRESS}::single_player_blackjack::place_bet_and_create_game`,
    arguments: [
      betAmountCoin,
      tx.object(houseDataId),
    ],
  });

  return executeTransaction({ suiClient, signer: playerKeypair, transaction: tx })
    .then((resp) => {
      const objectId = getCreatedObjectId(
        resp,
        "single_player_blackjack::Game"
      );
      if (!objectId) {
        throw new Error("Game not created");
      }
      console.log("Created game id:", objectId);
      return objectId;
    })
    .catch((err) => {
      console.log(err);
      return undefined;
    });
};
