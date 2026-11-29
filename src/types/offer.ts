export type MarketWorkspaceMode = "client" | "provider";

export interface OfferMetadata {
  title: string;
  summary: string;
  category: string;
  deliverables: string[];
}

export interface OfferItem {
  pda: string;
  marketplacePda: string;
  providerWallet: string;
  metadata: OfferMetadata;
  basePriceUsdc: number;
  providerBondUsdc: number;
  requiredClientBondUsdc: number;
  approvalWindowSecs: number;
  providerScore: number;
  providerReviews: number;
}

export interface CreateOfferInput {
  marketplacePda: string;
  title: string;
  summary: string;
  category: string;
  deliverablesText: string;
  basePriceUsdc: number;
  providerBondUsdc: number;
  requiredClientBondUsdc: number;
  approvalWindowSecs: number;
}
