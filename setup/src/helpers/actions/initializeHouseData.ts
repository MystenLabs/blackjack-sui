import { SuiGrpcClient } from "@mysten/sui/grpc";
import { Transaction } from "@mysten/sui/transactions";
import { getKeypair } from "../keypair/getKeyPair";
import {
  PACKAGE_ADDRESS,
  HOUSE_ADMIN_CAP,
  ADMIN_SECRET_KEY,
} from "../../config";
import { MIST_PER_SUI } from "@mysten/sui/utils";
import { executeTransaction } from "../general/executeTransaction";
import { getCreatedObjectId } from "../general/getCreatedObjectId";

interface InitializeHouseBalanceProps {
  suiClient: SuiGrpcClient;
}

export const initializeHouseData = async ({
  suiClient,
}: InitializeHouseBalanceProps): Promise<string | undefined> => {
  console.log("Initializing HouseData...");
  const tx = new Transaction();

  const houseCoin = tx.splitCoins(tx.gas, [
    tx.pure.u64(10 * Number(MIST_PER_SUI)),
  ]);

  // Use a dummy public key since we now use on-chain randomness
  const dummyPublicKey = new Array(48).fill(0); // 48 bytes of zeros

  tx.moveCall({
    target: `${PACKAGE_ADDRESS}::single_player_blackjack::initialize_house_data`,
    arguments: [
      tx.object(HOUSE_ADMIN_CAP),
      houseCoin,
      tx.pure.vector('u8', dummyPublicKey),
    ],
  });

  return executeTransaction({
    suiClient,
    signer: getKeypair(ADMIN_SECRET_KEY!),
    transaction: tx,
  })
    .then((resp) => {
      const houseDataId = getCreatedObjectId(
        resp,
        "single_player_blackjack::HouseData"
      );
      if (!houseDataId) {
        throw new Error("HouseData not created");
      }
      console.log({ houseDataId });
      return houseDataId;
    })
    .catch((err) => {
      console.error("Error = ", err);
      return undefined;
    });
};
