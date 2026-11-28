"use client";

import { createSolanaRpc } from "@solana/kit";
import type { ReactNode } from "react";
import { createContext, useMemo } from "react";

import { getExplorerUrl } from "@/lib/getExplorerUrl";
import { DEFAULT_NETWORK, RPC_URL } from "@/shared/constants";
import type { NetworkContextType } from "@/types/network";

export const NetworkContext = createContext<NetworkContextType>({
  selectedCluster: DEFAULT_NETWORK,
  rpc: createSolanaRpc(RPC_URL),
  explorerUrl: (path: string) => getExplorerUrl(path, DEFAULT_NETWORK),
});

export function NetworkContextProvider({ children }: { children: ReactNode }) {
  const rpc = useMemo(() => createSolanaRpc(RPC_URL), []);

  const explorerUrl = (path: string) => getExplorerUrl(path, DEFAULT_NETWORK);

  return (
    <NetworkContext.Provider
      value={{
        selectedCluster: DEFAULT_NETWORK,
        rpc,
        explorerUrl,
      }}
    >
      {children}
    </NetworkContext.Provider>
  );
}
