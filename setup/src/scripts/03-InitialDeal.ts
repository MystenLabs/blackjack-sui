import { suiClient } from "../helpers/general/suiClient";
import { doInitialDeal } from "../helpers/actions/doinitialDeal";
import { GAME_ID, HOUSE_DATA_ID } from "../config";

if (!GAME_ID) {
  throw new Error("GAME_ID is not set in your .env file");
}

doInitialDeal({
  suiClient,
  gameId: GAME_ID,
  houseDataId: HOUSE_DATA_ID!,
});
