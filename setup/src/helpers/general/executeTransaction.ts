import type { SuiClientTypes } from "@mysten/sui/client";
import type { Signer } from "@mysten/sui/cryptography";
import { SuiGrpcClient } from "@mysten/sui/grpc";
import { Transaction } from "@mysten/sui/transactions";

interface ExecuteTransactionProps {
  suiClient: SuiGrpcClient;
  signer: Signer;
  transaction: Transaction;
}

export type ExecutedTransaction = SuiClientTypes.Transaction<{
  effects: true;
  objectTypes: true;
  events: true;
}>;

// The network also returns a result for a transaction that aborted onchain.
// This function throws for such a result.
export const executeTransaction = async ({
  suiClient,
  signer,
  transaction,
}: ExecuteTransactionProps): Promise<ExecutedTransaction> => {
  const result = await suiClient.signAndExecuteTransaction({
    signer,
    transaction,
    include: { effects: true, objectTypes: true, events: true },
  });
  if (result.$kind === "FailedTransaction") {
    throw new Error(
      result.FailedTransaction.status.error?.message ?? "Transaction failed"
    );
  }
  // A read can be older than the execution. The next script step reads the objects that this transaction changed.
  await suiClient.waitForTransaction({ result });
  return result.Transaction;
};
