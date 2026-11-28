"use client";

import { PrivyProvider } from "@privy-io/react-auth";
import type { ReactNode } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { NetworkContextProvider } from "@/context/NetworkContext";
import {
  FallbackWalletProvider,
  WalletContextProvider,
} from "@/context/WalletContext";
import { HAS_PRIVY, PRIVY_APP_ID } from "@/shared/constants";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <NetworkContextProvider>
      <ToastContainer position="bottom-right" />
      {HAS_PRIVY ? (
        <PrivyProvider
          appId={PRIVY_APP_ID}
          config={{
            appearance: {
              theme: "light",
              accentColor: "#4F46E5",
            },
            loginMethods: ["email", "wallet", "google"],
            embeddedWallets: {
              solana: {
                createOnLogin: "users-without-wallets",
              },
            },
          }}
        >
          <WalletContextProvider>{children}</WalletContextProvider>
        </PrivyProvider>
      ) : (
        <FallbackWalletProvider>{children}</FallbackWalletProvider>
      )}
    </NetworkContextProvider>
  );
}
