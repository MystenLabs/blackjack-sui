"use client";

import { LargeScreenLayout } from "@/components/layouts/LargeScreenLayout";
import { BalanceProvider } from "@/contexts/BalanceContext";
import { useRegisterServiceWorker } from "@/hooks/useRegisterServiceWorker";
import { ChildrenProps } from "@/types/ChildrenProps";
import React from "react";
import { Toaster } from "react-hot-toast";
import { DAppKitProvider } from "@mysten/dapp-kit-react";
import { dAppKit } from "@/dapp-kit";

export const ProvidersAndLayout = ({ children }: ChildrenProps) => {
	const _ = useRegisterServiceWorker();

	return (
		<DAppKitProvider dAppKit={dAppKit}>
			<BalanceProvider>
				<main
					className={`min-h-screen w-screen`}
					style={{
						backgroundImage: "url('/general/background.svg')",
						backgroundSize: "cover",
						backgroundPositionX: "center",
						backgroundPositionY: "top",
					}}
				>
					<LargeScreenLayout>{children}</LargeScreenLayout>
					<Toaster
						position="bottom-center"
						toastOptions={{
							duration: 5000,
						}}
					/>
				</main>
			</BalanceProvider>
		</DAppKitProvider>
	);
};
