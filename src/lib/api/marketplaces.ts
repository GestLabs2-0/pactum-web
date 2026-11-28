import { API_URL } from "@/shared/constants";
import type {
  CreateMarketplaceInput,
  MarketplaceItem,
  MarketplaceRolesResponse,
} from "@/types/marketplace";

export const FALLBACK_MARKETPLACES: MarketplaceItem[] = [
  {
    pda: "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
    name: "Servicios Digitales & Diseño",
    disputeMode: "DecentralizedJury",
    clientRequiresKyc: false,
    isActive: true,
    minJuryFeeUsdc: 15,
  },
  {
    pda: "9mPqRs4TuvWxYz1234567890AbCdEfGhIjKlMnOpQrSt",
    name: "Logística & Carga Internacional",
    disputeMode: "Hybrid",
    clientRequiresKyc: true,
    isActive: true,
    minJuryFeeUsdc: 30,
  },
  {
    pda: "4kLmNoPqRsTuVwXyZ1234567890aBcDeFgHiJkLmNoPq",
    name: "Auditoría & Desarrollo Solana",
    disputeMode: "ArbiterOnly",
    clientRequiresKyc: false,
    isActive: true,
    minJuryFeeUsdc: 25,
  },
];

export async function fetchMarketplaces(): Promise<MarketplaceItem[]> {
  try {
    const res = await fetch(`${API_URL}/marketplaces`, { cache: "no-store" });
    if (!res.ok) return FALLBACK_MARKETPLACES;
    const data = (await res.json()) as MarketplaceItem[];
    return Array.isArray(data) && data.length > 0
      ? data
      : FALLBACK_MARKETPLACES;
  } catch {
    return FALLBACK_MARKETPLACES;
  }
}

export async function fetchMarketplaceRoles(
  pda: string,
  token: string,
): Promise<MarketplaceRolesResponse | null> {
  try {
    const res = await fetch(`${API_URL}/marketplaces/${pda}/roles/me`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    if (!res.ok) return null;
    return (await res.json()) as MarketplaceRolesResponse;
  } catch {
    return null;
  }
}

export async function createMarketplaceDraft(
  input: CreateMarketplaceInput,
  token: string | null,
): Promise<MarketplaceItem> {
  if (token) {
    try {
      const res = await fetch(`${API_URL}/marketplaces`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(input),
      });
      if (res.ok) {
        return (await res.json()) as MarketplaceItem;
      }
    } catch {
      // Fallback to local sandbox item when backend is offline.
    }
  }

  return {
    pda: `Mk${Math.random().toString(36).slice(2, 10).toUpperCase()}8xPactumDemo`,
    name: input.name,
    disputeMode: input.disputeMode,
    clientRequiresKyc: input.clientRequiresKyc,
    isActive: true,
    minJuryFeeUsdc: input.minJuryFeeUsdc,
  };
}
