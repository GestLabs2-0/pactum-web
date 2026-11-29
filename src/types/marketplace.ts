import type { DisputeMode } from "@/types/console";

export interface MarketplaceItem {
  pda: string;
  name: string;
  disputeMode: DisputeMode;
  clientRequiresKyc: boolean;
  isActive: boolean;
  minJuryFeeUsdc: number;
  clientRegistered?: boolean;
  providerRegistered?: boolean;
}

export interface MarketplaceRolesResponse {
  client: boolean;
  provider: boolean;
}

export interface CreateMarketplaceInput {
  name: string;
  disputeMode: DisputeMode;
  clientRequiresKyc: boolean;
  minJuryFeeUsdc: number;
}
