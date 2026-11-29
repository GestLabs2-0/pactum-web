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
import { HAS_PRIVY, PRIVY_APP_ID, RPC_URL, WS_RPC_URL } from "@/shared/constants";
import { createSolanaRpc, createSolanaRpcSubscriptions } from "@solana/kit";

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
            }, solana: {
              "rpcs": {
                "solana:devnet": {
                  rpc: createSolanaRpc(RPC_URL),
                  rpcSubscriptions: createSolanaRpcSubscriptions(WS_RPC_URL)
                }
              }
            },
            loginMethods: ["email", "wallet"],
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
