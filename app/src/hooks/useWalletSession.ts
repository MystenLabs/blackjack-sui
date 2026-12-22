import {useWallets} from "@mysten/dapp-kit-react";
import {getSession, isGoogleWallet} from "@mysten/enoki";
import {useEffect, useState} from "react";

export default function useWalletSession() {
	const googleWallet = useWallets().find(isGoogleWallet);
	const [jwt, setJwt] = useState<string | null>(null);

	// This effect has no dependency list on purpose. After a new sign-in, the wallet
	// stores the new token after it tells its listeners, so a list can keep the old token.
	useEffect(() => {
		(async () => {
			if (!googleWallet) {
				throw new Error('Google wallet provider is not available');
			}

			const session = await getSession(googleWallet);
			if (session?.jwt) {
				setJwt(session.jwt);
			}
		})();
	});

	return {
		jwt,
	};
}