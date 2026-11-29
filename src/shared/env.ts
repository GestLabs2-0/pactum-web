import type { Address } from "@solana/kit";

import type { ClusterNames } from "@/types/network";

export const env = {
  privyAppId: process.env.NEXT_PUBLIC_PRIVY_APP_ID ?? "",
  apiUrl: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001",
  solanaCluster: (process.env.NEXT_PUBLIC_SOLANA_CLUSTER ??
    "devnet") as ClusterNames,
  solanaWsRpcUrl: process.env.NEXT_PUBLIC_SOLANA_WSS_RPC_URL ?? "wss://api.devnet.solana.com",
  solanaRpcUrl:
    process.env.NEXT_PUBLIC_SOLANA_RPC_URL ?? "https://api.devnet.solana.com",
  usdcMint: (process.env.NEXT_PUBLIC_USDC_MINT ??
    "4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU") as Address,
} as const;
