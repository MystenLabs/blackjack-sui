import { suiClient } from "../helpers/general/suiClient";
import { GAME_ID, HOUSE_DATA_ID } from "../config";
import { houseHitOrStand } from "../helpers/actions/houseHitOrStand";

const houseExecuteStand = async () => {
  await houseHitOrStand({
    gameId: GAME_ID,
    move: "stand",
    suiClient,
    houseDataId: HOUSE_DATA_ID,
  });
};

houseExecuteStand();
