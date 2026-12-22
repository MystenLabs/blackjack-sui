import { suiClient } from "../helpers/general/suiClient";
import { ADMIN_SECRET_KEY, HOUSE_DATA_ID } from "../config";
import { withdrawFromHouse } from "../helpers/actions/withdrawFromHouse";

const withdrawHouse = async () => {
  await withdrawFromHouse({
    suiClient,
    houseDataId: HOUSE_DATA_ID,
    adminSecretKey: ADMIN_SECRET_KEY,
  });
};

withdrawHouse();
