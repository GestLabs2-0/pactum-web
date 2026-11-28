import type { createSolanaRpc } from "@solana/kit";

export type ClusterNames = "localnet" | "devnet" | "mainnet-beta";

export type SolanaRpcClient = ReturnType<typeof createSolanaRpc>;

export interface NetworkContextType {
  selectedCluster: ClusterNames;
  rpc: SolanaRpcClient;
  explorerUrl: (path: string) => string;
}
