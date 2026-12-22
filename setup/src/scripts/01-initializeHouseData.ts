import { suiClient } from "../helpers/general/suiClient";
import { initializeHouseData } from "../helpers/actions/initializeHouseData";
import fs from "fs";

const initializeHouse = async () => {
  const houseDataId = await initializeHouseData({
    suiClient,
  });
  fs.appendFileSync("./.env", `HOUSE_DATA_ID=${houseDataId}\n`);
  fs.appendFileSync(
    "../app/.env.local",
    `NEXT_PUBLIC_HOUSE_DATA_ID=${houseDataId}\n`
  );
};

initializeHouse();
