import { SuiGrpcClient } from "@mysten/sui/grpc";
import { SUI_NETWORK } from "../../config";

// The same rule as `getNetworkName` in the app.
const network =
  ["mainnet", "testnet", "devnet"].find((name) => SUI_NETWORK.includes(name)) ??
  "localnet";

export const suiClient = new SuiGrpcClient({ baseUrl: SUI_NETWORK, network });
