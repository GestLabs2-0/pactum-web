import type { Address, Instruction } from "@solana/kit";
import { createNoopSigner } from "@solana/kit";

import {
  DisputeMode as CoreDisputeMode,
  getCreateMarketplaceInstructionAsync,
  getInitClientInstructionAsync,
  getInitProviderInstructionAsync,
  IdentityPolicy,
  IntegratorPolicy,
  StorageBackend,
} from "@GestLabs2-0/pactum-core";
import type { DisputeMode } from "@/types/console";
import type {
  AgreementActionParams,
  CreateFixedAgreementParams,
  CreateOfferTxParams,
  InitMarketplaceParams,
  InitRoleParams,
  ReviewCounterpartyParams,
  SubmitMilestoneTxParams,
} from "@/types/contracts";

const USDC_DECIMALS = BigInt(1_000_000);

function toDisputeMode(mode: DisputeMode): CoreDisputeMode {
  if (mode === "DecentralizedJury") return CoreDisputeMode.DecentralizedJury;
  if (mode === "Hybrid") return CoreDisputeMode.Hybrid;
  return CoreDisputeMode.IntegratorOnly;
}

export async function buildInitMarketplaceIx(
  wallet: Address,
  params: InitMarketplaceParams,
): Promise<Instruction[]> {
  const signer = createNoopSigner(wallet);
  const marketId = BigInt(Date.now());
  const ix = await getCreateMarketplaceInstructionAsync({
    payer: signer,
    marketId,
    name: params.name,
    committee: wallet,
    disputeMode: toDisputeMode(params.disputeMode),
    storageBackend: StorageBackend.Ipfs,
    integratorPolicy: IntegratorPolicy.Permissionless,
    kybCredential: null,
    clientRequiresKyc: params.clientRequiresKyc,
    providerIdentity: {
      policy: params.clientRequiresKyc
        ? IdentityPolicy.InitialKyc
        : IdentityPolicy.None,
      credential: null,
    },
    judgeIdentity: { policy: IdentityPolicy.None, credential: null },
    minJudgeStake: BigInt(100) * USDC_DECIMALS,
    maxJudgeStake: BigInt(10_000) * USDC_DECIMALS,
    minJuryFee: BigInt(Math.max(1, params.minJuryFeeUsdc)) * USDC_DECIMALS,
    providerCancellationPenaltyPct: 10,
  });

  return [ix];
}

export async function buildInitRoleIx(
  wallet: Address,
  params: InitRoleParams,
): Promise<Instruction[]> {
  const signer = createNoopSigner(wallet);
  if (params.role === "client") {
    const ix = await getInitClientInstructionAsync({
      marketplace: params.marketplacePda,
      userMain: params.userMainAcc,
      authority: signer,
      payer: signer,
    });
    return [ix];
  }

  const ix = await getInitProviderInstructionAsync({
    marketplace: params.marketplacePda,
    userMain: params.userMainAcc,
    authority: signer,
    payer: signer,
  });
  return [ix];
}

export async function buildCreateOfferIx(
  _wallet: Address,
  _params: CreateOfferTxParams,
): Promise<Instruction[]> {
  // Requires offer PDA / counter from pactum-backend draft response before calling getCreateOfferInstructionAsync.
  return [];
}

export async function buildCreateFixedAgreementIx(
  _wallet: Address,
  _params: CreateFixedAgreementParams,
): Promise<Instruction[]> {
  // Requires client USDC ATA and platform config accounts from live RPC/backend.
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
