import { createDAppKit } from "@mysten/dapp-kit-react";
import { enokiWalletsInitializer, isEnokiNetwork } from "@mysten/enoki";
import { suiClient } from "@/helpers/suiClient";

const network = process.env.NEXT_PUBLIC_SUI_NETWORK_NAME!;

export const dAppKit = createDAppKit({
  networks: [network],
  createClient: () => suiClient,
  // The app signs in with Google only, so the Slush wallet stays off.
  slushWalletConfig: null,
  walletInitializers: isEnokiNetwork(network)
    ? [
        enokiWalletsInitializer({
          apiKey: process.env.NEXT_PUBLIC_ENOKI_API_KEY!,
          providers: {
            google: {
              clientId: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!,
              // The profile menu shows the name, the email, and the picture from the token.
              // Google adds them only for these scopes. Enoki adds `openid` itself.
              extraParams: { scope: "email profile" },
            },
          },
        }),
      ]
    : [],
});

declare module "@mysten/dapp-kit-react" {
  interface Register {
    dAppKit: typeof dAppKit;
  }
}
