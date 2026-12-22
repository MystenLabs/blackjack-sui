import { bcs } from "@mysten/sui/bcs";

// `HitRequest` and `StandRequest` have the same fields.
export const HitOrStandRequest = bcs.struct("HitOrStandRequest", {
  id: bcs.Address,
  game_id: bcs.Address,
  current_player_sum: bcs.u8(),
});
