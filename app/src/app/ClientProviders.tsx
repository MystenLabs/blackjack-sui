"use client";

import dynamic from "next/dynamic";

// Wallets exist only in the browser, so the server does not render the providers.
export const ClientProviders = dynamic(
  () => import("./ProvidersAndLayout").then((mod) => mod.ProvidersAndLayout),
  { ssr: false }
);
