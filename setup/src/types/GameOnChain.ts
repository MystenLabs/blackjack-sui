import { bcs } from "@mysten/sui/bcs";

// The fields are in the order of the `Game` struct in `single_player_blackjack.move`.
export const Game = bcs.struct("Game", {
  id: bcs.Address,
  total_stake: bcs.struct("Balance", { value: bcs.u64() }),
  player: bcs.Address,
  player_cards: bcs.vector(bcs.u8()),
  player_sum: bcs.u8(),
  dealer_cards: bcs.vector(bcs.u8()),
  dealer_sum: bcs.u8(),
  status: bcs.u8(),
  counter: bcs.u8(),
  used_cards: bcs.vector(bcs.u8()),
});

export type GameOnChain = typeof Game.$inferType;
