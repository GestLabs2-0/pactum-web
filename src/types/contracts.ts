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
  marketId?: bigint | number;
  minJudgeStakeUsdc?: number;
  maxJudgeStakeUsdc?: number;
  providerCancellationPenaltyPct?: number;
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
  juryFeeUsdc?: number;
  cancellationWindowHours?: number;
  clientRefundPct?: number;
}

export interface UpdateOfferParams {
  marketplacePda: Address;
  offerPda: Address;
  basePriceUsdc?: number;
  approvalWindowSecs?: number;
  bondUsdc?: number;
  juryFeeUsdc?: number;
  contentRef?: string;
  active?: boolean;
}

export interface CloseOfferParams {
  marketplacePda: Address;
  offerPda: Address;
  rentPayer?: Address;
}

export interface CreateFixedAgreementParams {
  marketplacePda: Address;
  offerPda: Address;
  providerWallet: Address;
  totalAmountUsdc: number;
  clientBondUsdc: number;
  nonce?: bigint | number;
  milestoneAmountsUsdc?: number[];
  stepDurationSecs?: number;
  dealContractHash?: string | null;
}

export interface ProposeAgreementParams {
  marketplacePda: Address;
  offerPda: Address;
  providerWallet: Address;
  milestoneAmountsUsdc: number[];
  stepDurationSecs: number;
  nonce?: bigint | number;
  dealContractHash?: string | null;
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

export interface OpenDisputeParams {
  agreementPda: Address;
  marketplacePda?: Address;
  clientWallet?: Address;
  providerWallet?: Address;
}

export interface EscalateDisputeParams {
  disputePda: Address;
  marketplacePda?: Address;
  clientWallet?: Address;
  providerWallet?: Address;
}

export interface LinkEvidenceParams {
  disputePda: Address;
  evidenceHash: string;
}

export interface SolveP2pAgreementParams {
  disputePda: Address;
  agreementPda: Address;
  marketplacePda: Address;
  clientWallet: Address;
  providerWallet: Address;
  clientSharePct: number;
  rentPayer?: Address;
}

export interface ResolveByIntegratorParams {
  disputePda: Address;
  agreementPda: Address;
  marketplacePda: Address;
  clientWallet: Address;
  providerWallet: Address;
  outcome: "ClientWins" | "ProviderWins" | "NoFault";
  rentPayer?: Address;
}

export interface CommitVoteParams {
  disputePda: Address;
  marketplacePda: Address;
  voteRecordPda: Address;
  jurorIndex: number;
  commitHash: string;
}

export interface RevealVoteParams {
  disputePda: Address;
  marketplacePda: Address;
  voteRecordPda: Address;
  choice: "ClientWins" | "ProviderWins" | "NoFault";
  salt: string;
}

export interface ClaimJuryFeeParams {
  disputePda: Address;
  marketplacePda: Address;
  voteRecordPda: Address;
  feeVault: Address;
  jurorIndex: number;
}

export interface StakeJudgeParams {
  marketplacePda?: Address;
  userMainAcc?: Address;
  amountUsdc: number;
  poolId?: number;
  leafIndex?: number;
}

export interface UnstakeJudgeParams {
  marketplacePda?: Address;
  amountUsdc: number;
}
