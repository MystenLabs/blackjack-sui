import { suiClient } from "../helpers/general/suiClient";
import { getGameObject } from "../helpers/getObject/getGameObject";
import { GAME_ID } from "../config";

const getGame = async () => {
  if (!GAME_ID) {
    throw new Error("GAME_ID is not set in your .env file");
  }
  const game = await getGameObject({
    suiClient,
    gameId: GAME_ID,
  });
  console.log(game);
};

getGame();
