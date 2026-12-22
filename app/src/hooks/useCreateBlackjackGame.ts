import { useCallback, useState } from "react";
import { Transaction } from "@mysten/sui/transactions";
import toast from "react-hot-toast";
import axios from "axios";
import { MIST_PER_SUI } from "@mysten/sui/utils";
import { placeBetAndCreateGame } from '@/__generated__/blackjack/single_player_blackjack';
import useSponsoredTransaction from "@/hooks/useSponsoredTransaction";
import { useCurrentAccount } from "@mysten/dapp-kit-react";
import { getCreatedObjectId } from "@/helpers/getCreatedObjectId";
import { useBalance } from "@/contexts/BalanceContext";
import { useSui } from "./useSui";

const BET_AMOUNT = BigInt(0.2 * Number(MIST_PER_SUI));

interface HandleCreateGameSuccessResponse {
  gameId: string;
  txDigest: string;
}

export const useCreateBlackjackGame = () => {
  const currentAccount = useCurrentAccount();
  const { suiClient } = useSui();
  const { sponsorAndSignTransaction } = useSponsoredTransaction();
  const [isCreateGameLoading, setIsCreateGameLoading] = useState(false);
  const [isInitialDealLoading, setIsInitialDealLoading] = useState(false);
  const { handleRefreshBalance } = useBalance();

  const handleCreateGameAndDeal = useCallback(
    async (reFetchGame: (gameId: string, txDigest?: string) => Promise<void>): Promise<HandleCreateGameSuccessResponse | null> => {
      if (!currentAccount) {
        throw new Error('No account is available for creating the game');
      }

      setIsCreateGameLoading(true);

      const tx = new Transaction();
      tx.setSender(currentAccount.address)

      // In SDK 3, `coinWithBalance` can add `0x2::coin` Move calls that the sponsor does not allow.
      // `MergeCoins` and `SplitCoins` are not Move calls, so the sponsor accepts them.
      return suiClient
          .listCoins({ owner: currentAccount.address })
          .then(({ objects: coins }) => {
            const [betSource, ...otherCoins] = coins.map(({ objectId }) =>
                tx.object(objectId)
            );
            if (!betSource) {
              throw new Error("The player has no SUI coin");
            }
            if (otherCoins.length > 0) {
              tx.mergeCoins(betSource, otherCoins);
            }
            const [betAmountCoin] = tx.splitCoins(betSource, [BET_AMOUNT]);
            tx.add(
                placeBetAndCreateGame({
                  arguments: [
                    betAmountCoin,
                    tx.object(process.env.NEXT_PUBLIC_HOUSE_DATA_ID!),
                  ],
                }),
            );
            return sponsorAndSignTransaction(tx);
          })
          .then((resp) => {
            const objectId = getCreatedObjectId(
                resp,
                "single_player_blackjack::Game"
            );
            if (!objectId) {
              throw new Error("Game not created");
            }
            console.log("Created game id:", objectId);
            handleRefreshBalance();
            reFetchGame(objectId, resp.digest);
            setIsCreateGameLoading(false);
            setIsInitialDealLoading(true);
            toast.success("Game created!");
            return makeInitialDealRequest({
              gameId: objectId,
              txDigest: resp.digest,
            });
          })
          .catch((err) => {
            console.log(err);
            setIsCreateGameLoading(false);
            toast.error("Game creation failed");
            return null;
          });
    },
    [currentAccount, suiClient, sponsorAndSignTransaction, handleRefreshBalance]
  );

  // Passes the txDigest from the game creation tx to the API
  // So that the API will waitForTransactionBlock on it before making the initial deal
  const makeInitialDealRequest = async ({
    gameId,
    txDigest,
  }: HandleCreateGameSuccessResponse): Promise<HandleCreateGameSuccessResponse | null> => {
    console.log("Making initial deal request to the API...");
    return axios
      .post(`/api/games/${gameId}/deal`, {
        txDigest,
      })
      .then((resp) => {
        const { message, txDigest } = resp.data;
        console.log(message);
        setIsInitialDealLoading(false);
        return {
          gameId,
          txDigest,
        };
      })
      .catch((error) => {
        console.log(error);
        toast.error("Game created, but initial deal failed.");
        setIsInitialDealLoading(false);
        return null;
      });
  };

  return {
    isCreateGameLoading,
    isInitialDealLoading,
    handleCreateGameAndDeal,
  };
};
