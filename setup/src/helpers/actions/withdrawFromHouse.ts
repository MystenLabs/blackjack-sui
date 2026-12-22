import { SuiGrpcClient } from "@mysten/sui/grpc";
import { Transaction } from "@mysten/sui/transactions";
import { PACKAGE_ADDRESS } from "../../config";
import { getKeypair } from "../keypair/getKeyPair";
import { executeTransaction } from "../general/executeTransaction";

interface DrawFromHouse {
  suiClient: SuiGrpcClient;
  houseDataId: string;
  adminSecretKey: string;
}

export const withdrawFromHouse = async ({
  suiClient,
  houseDataId,
  adminSecretKey,
}: DrawFromHouse) => {
  const tx = new Transaction();

  tx.moveCall({
    target: `${PACKAGE_ADDRESS}::single_player_blackjack::withdraw`,
    arguments: [tx.object(houseDataId)],
  });

  return executeTransaction({
    suiClient,
    signer: getKeypair(adminSecretKey),
    transaction: tx,
  })
    .then(() => {
      console.log("Withdrawn from house successfully");
    })
    .catch((err) => {
      console.log(err);
    });
};
