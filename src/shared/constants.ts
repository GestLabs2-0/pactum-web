import type { Address } from "@solana/kit";

import { env } from "@/shared/env";

export const PRIVY_APP_ID = env.privyAppId;

export const HAS_PRIVY =
  Boolean(PRIVY_APP_ID) && PRIVY_APP_ID !== "your-privy-app-id";

export const API_BASE_URL = env.apiUrl;

export const API_URL = `${API_BASE_URL.replace(/\/+$/, "")}/api/v1.0`;

export const DEFAULT_NETWORK = env.solanaCluster;

export const RPC_URL = env.solanaRpcUrl;

export const WS_RPC_URL = env.solanaWsRpcUrl;

export const USDC_MINT = env.usdcMint;

export const TOKEN_PROGRAM_ID =
  "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA" as Address;

export const ASSOCIATED_TOKEN_PROGRAM_ID =
  "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL" as Address;
