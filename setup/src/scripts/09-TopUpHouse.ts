import { suiClient } from "../helpers/general/suiClient";
import { ADMIN_SECRET_KEY, HOUSE_DATA_ID } from "../config";
import { topUpHouseData } from "../helpers/actions/topUpHouse";

const houseTopUp = async () => {
  await topUpHouseData({
    adminSecretKey: ADMIN_SECRET_KEY,
    houseDataId: HOUSE_DATA_ID,
    suiClient,
  });
};

houseTopUp();
