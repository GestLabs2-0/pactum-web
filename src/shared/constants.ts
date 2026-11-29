import type { Address } from "@solana/kit";

import type { ClusterNames } from "@/types/network";

export const PRIVY_APP_ID = process.env.NEXT_PUBLIC_PRIVY_APP_ID ?? "";

export const HAS_PRIVY =
  Boolean(PRIVY_APP_ID) && PRIVY_APP_ID !== "your-privy-app-id";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

export const API_URL = `${API_BASE_URL.replace(/\/+$/, "")}/api/v1.0`;

export const DEFAULT_NETWORK = (process.env.NEXT_PUBLIC_SOLANA_CLUSTER ??
  "devnet") as ClusterNames;

export const RPC_URL =
  process.env.NEXT_PUBLIC_SOLANA_RPC_URL ?? "https://api.devnet.solana.com";

// Devnet USDC mint by default; override via NEXT_PUBLIC_USDC_MINT in .env.local
export const USDC_MINT = (process.env.NEXT_PUBLIC_USDC_MINT ??
  "4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU") as Address;

export const TOKEN_PROGRAM_ID =
  "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA" as Address;

export const ASSOCIATED_TOKEN_PROGRAM_ID =
  "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL" as Address;
