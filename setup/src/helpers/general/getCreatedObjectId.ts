import type { ExecutedTransaction } from "./executeTransaction";

export const getCreatedObjectId = (
  transaction: ExecutedTransaction,
  typeSuffix: string
) =>
  transaction.effects.changedObjects.find(
    ({ idOperation, objectId }) =>
      idOperation === "Created" &&
      transaction.objectTypes[objectId]?.endsWith(typeSuffix)
  )?.objectId;
