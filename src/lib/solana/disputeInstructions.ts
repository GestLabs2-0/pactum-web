import type { Address, Instruction } from "@solana/kit";
import { createNoopSigner } from "@solana/kit";

import {
  findDisputePda,
  getEscalateDisputeInstructionAsync,
  getOpenDisputeInstructionAsync,
} from "@GestLabs2-0/pactum-disputes";
import {
  getStakeJudgeInstructionAsync,
  getUnstakeJudgeInstructionAsync,
} from "@GestLabs2-0/pactum-treasury";
import {
  findClientPda,
  findProviderPda,
  getAssociatedTokenAddress,
} from "@/lib/solana/accounts";
import { USDC_MINT } from "@/shared/constants";
import type {
  EscalateDisputeParams,
  OpenDisputeParams,
  StakeJudgeParams,
  UnstakeJudgeParams,
} from "@/types/contracts";

const USDC_DECIMALS = BigInt(1_000_000);

export async function buildOpenDisputeIx(
  wallet: Address,
  params: OpenDisputeParams,
): Promise<Instruction[]> {
  if (
    !params.marketplacePda ||
    !params.clientWallet ||
    !params.providerWallet
  ) {
    return [];
  }
  const signer = createNoopSigner(wallet);
  const [clientPda] = await findClientPda({
    marketplace: params.marketplacePda,
    authority: params.clientWallet,
  });
  const [providerPda] = await findProviderPda({
    marketplace: params.marketplacePda,
    authority: params.providerWallet,
  });

  const ix = await getOpenDisputeInstructionAsync({
    targetAgreement: params.agreementPda,
    agreement: params.agreementPda,
    marketplace: params.marketplacePda,
    client: clientPda,
    provider: providerPda,
    signer,
    payer: signer,
  });
  return [ix];
}

export async function buildEscalateDisputeIx(
  wallet: Address,
  params: EscalateDisputeParams,
): Promise<Instruction[]> {
  if (
    !params.marketplacePda ||
    !params.clientWallet ||
    !params.providerWallet
  ) {
    return [];
  }
  const signer = createNoopSigner(wallet);
  const [clientPda] = await findClientPda({
    marketplace: params.marketplacePda,
    authority: params.clientWallet,
  });
  const [providerPda] = await findProviderPda({
    marketplace: params.marketplacePda,
    authority: params.providerWallet,
  });

  const ix = await getEscalateDisputeInstructionAsync({
    dispute: params.disputePda,
    client: clientPda,
    provider: providerPda,
    signer,
  });
  return [ix];
}

export async function buildStakeJudgeIx(
  wallet: Address,
  params: StakeJudgeParams,
): Promise<Instruction[]> {
  if (!params.marketplacePda) return [];
  const signer = createNoopSigner(wallet);
  const userTokenAccount = await getAssociatedTokenAddress(wallet, USDC_MINT);

  const ix = await getStakeJudgeInstructionAsync({
    authority: signer,
    marketplace: params.marketplacePda,
    userTokenAccount,
    usdcMint: USDC_MINT,
    amount: BigInt(params.amountUsdc) * USDC_DECIMALS,
    poolId: params.poolId ?? 0,
    leafIndex: params.leafIndex ?? 0,
  });
  return [ix];
}

export async function buildUnstakeJudgeIx(
  wallet: Address,
  params: UnstakeJudgeParams,
): Promise<Instruction[]> {
  if (!params.marketplacePda) return [];
  const signer = createNoopSigner(wallet);
  const userTokenAccount = await getAssociatedTokenAddress(wallet, USDC_MINT);

  const ix = await getUnstakeJudgeInstructionAsync({
    authority: signer,
    marketplace: params.marketplacePda,
    userTokenAccount,
    usdcMint: USDC_MINT,
    amount: BigInt(params.amountUsdc) * USDC_DECIMALS,
  });
  return [ix];
}

export { findDisputePda };
