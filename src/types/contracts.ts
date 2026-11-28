import type { Address } from "@solana/kit";

import type { DisputeMode } from "@/types/console";

export interface ContractActionResult {
  status: boolean;
  signature?: string;
  mocked?: boolean;
  error?: unknown;
}

export interface InitMarketplaceParams {
  name: string;
  disputeMode: DisputeMode;
  clientRequiresKyc: boolean;
  minJuryFeeUsdc: number;
}

export interface InitRoleParams {
  marketplacePda: Address;
  role: "client" | "provider";
  userMainAcc?: Address;
}

export interface CreateOfferTxParams {
  marketplacePda: Address;
  contentRef: string;
  stateHash: string;
  basePriceUsdc: number;
  providerBondUsdc: number;
  requiredClientBondUsdc: number;
  approvalWindowSecs: number;
}

export interface CreateFixedAgreementParams {
  marketplacePda: Address;
  offerPda: Address;
  providerWallet: Address;
  totalAmountUsdc: number;
  clientBondUsdc: number;
}

export interface AgreementActionParams {
  agreementPda: Address;
  marketplacePda?: Address;
  clientWallet?: Address;
  providerWallet?: Address;
  rentPayer?: Address;
}

export interface SubmitMilestoneTxParams {
  agreementPda: Address;
  marketplacePda?: Address;
  deliverableHash: string;
}

export interface ReviewCounterpartyParams {
  agreementPda: Address;
  marketplacePda?: Address;
  clientWallet?: Address;
  providerWallet?: Address;
  rating: number;
}
