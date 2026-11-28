import type { Address, Instruction } from "@solana/kit";

import type {
  AgreementActionParams,
  CreateFixedAgreementParams,
  CreateOfferTxParams,
  InitMarketplaceParams,
  InitRoleParams,
  ReviewCounterpartyParams,
  SubmitMilestoneTxParams,
} from "@/types/contracts";

/**
 * Mock instruction builders for `pactum-core` and `pactum-escrow`.
 * TODO: Replace each builder with the generated Codama/Anchor instruction
 * once the `@pactum/*` client packages are published.
 */
export async function buildInitMarketplaceIx(
  _wallet: Address,
  _params: InitMarketplaceParams,
): Promise<Instruction[]> {
  return [];
}

export async function buildInitRoleIx(
  _wallet: Address,
  _params: InitRoleParams,
): Promise<Instruction[]> {
  return [];
}

export async function buildCreateOfferIx(
  _wallet: Address,
  _params: CreateOfferTxParams,
): Promise<Instruction[]> {
  return [];
}

export async function buildCreateFixedAgreementIx(
  _wallet: Address,
  _params: CreateFixedAgreementParams,
): Promise<Instruction[]> {
  return [];
}

export async function buildProviderAcceptAgreementIx(
  _wallet: Address,
  _params: AgreementActionParams,
): Promise<Instruction[]> {
  return [];
}

export async function buildSubmitMilestoneIx(
  _wallet: Address,
  _params: SubmitMilestoneTxParams,
): Promise<Instruction[]> {
  return [];
}

export async function buildApproveMilestoneIx(
  _wallet: Address,
  _params: AgreementActionParams,
): Promise<Instruction[]> {
  return [];
}

export async function buildReviewCounterpartyIx(
  _wallet: Address,
  _params: ReviewCounterpartyParams,
): Promise<Instruction[]> {
  return [];
}
