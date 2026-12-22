import type { SuiClientTypes } from "@mysten/sui/client";

// The network also returns a result for a transaction that aborted onchain.
export const getSuccessfulTransaction = <
  Include extends SuiClientTypes.TransactionInclude,
>(
  result: SuiClientTypes.TransactionResult<Include>
) => {
  if (result.$kind === "FailedTransaction") {
    throw new Error(
      result.FailedTransaction.status.error?.message ?? "Transaction failed"
    );
  }
  return result.Transaction;
};
