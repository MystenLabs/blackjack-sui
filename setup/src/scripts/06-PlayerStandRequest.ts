import { suiClient } from "../helpers/general/suiClient";
import { doPlayerHitOrStand } from "../helpers/actions/playerHitOrStandRequest";
import { BJ_PLAYER_SECRET_KEY, GAME_ID } from "../config";

if (!BJ_PLAYER_SECRET_KEY) {
  throw new Error("BJ_PLAYER_SECRET_KEY is not set in your .env file");
}

doPlayerHitOrStand({
  playerSecretKey: BJ_PLAYER_SECRET_KEY,
  suiClient,
  gameId: GAME_ID,
  move: "stand",
});
