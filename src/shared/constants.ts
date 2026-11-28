import type { ClusterNames } from "@/types/network";

export const PRIVY_APP_ID = process.env.NEXT_PUBLIC_PRIVY_APP_ID ?? "";

export const HAS_PRIVY =
  Boolean(PRIVY_APP_ID) && PRIVY_APP_ID !== "your-privy-app-id";

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

export const DEFAULT_NETWORK = (process.env.NEXT_PUBLIC_SOLANA_CLUSTER ??
  "devnet") as ClusterNames;

export const RPC_URL =
  process.env.NEXT_PUBLIC_SOLANA_RPC_URL ?? "https://api.devnet.solana.com";
