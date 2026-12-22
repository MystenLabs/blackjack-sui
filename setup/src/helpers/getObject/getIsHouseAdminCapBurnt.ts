import { SuiGrpcClient } from "@mysten/sui/grpc";
import { getKeypair } from "../keypair/getKeyPair";
import { ADMIN_SECRET_KEY, PACKAGE_ADDRESS } from "../../config";

interface GetIsHouseAdminCapBurntProps {
  suiClient: SuiGrpcClient;
}

export const getIsHouseAdminCapBurnt = async ({
  suiClient,
}: GetIsHouseAdminCapBurntProps): Promise<boolean> => {
  const adminKeypair = getKeypair(ADMIN_SECRET_KEY!);
  const adminAddress = adminKeypair.getPublicKey().toSuiAddress();

  return suiClient
    .listOwnedObjects({
      owner: adminAddress,
      type: `${PACKAGE_ADDRESS}::single_player_blackjack::HouseAdminCap`,
    })
    .then(async (resp) => {
      return resp.objects.length === 0;
    });
};
