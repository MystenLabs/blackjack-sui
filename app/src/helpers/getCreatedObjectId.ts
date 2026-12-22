import type { SuiClientTypes } from "@mysten/sui/client";

export const getCreatedObjectId = (
  transaction: SuiClientTypes.Transaction<{ effects: true; objectTypes: true }>,
  typeSuffix: string
) =>
  transaction.effects.changedObjects.find(
    ({ idOperation, objectId }) =>
      idOperation === "Created" &&
      transaction.objectTypes[objectId]?.endsWith(typeSuffix)
  )?.objectId;
