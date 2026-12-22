import { SuiGrpcClient } from '@mysten/sui/grpc';

export const suiClient = new SuiGrpcClient({
	baseUrl: process.env.NEXT_PUBLIC_SUI_NETWORK!,
	network: process.env.NEXT_PUBLIC_SUI_NETWORK_NAME!,
	mvr: {
		overrides: {
			packages: {
				'@local-pkg/blackjack': process.env.NEXT_PUBLIC_PACKAGE_ADDRESS!,
			},
		},
	},
});
