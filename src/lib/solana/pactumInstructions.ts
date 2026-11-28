import type { Address, Instruction } from "@solana/kit";
import { createNoopSigner } from "@solana/kit";

import {
  DisputeMode as CoreDisputeMode,
  fetchMaybeProvider,
  getCreateMarketplaceInstructionAsync,
  getCreateOfferInstructionAsync,
  getInitClientInstructionAsync,
  getInitProviderInstructionAsync,
  IdentityPolicy,
  IntegratorPolicy,
  PricingType,
  StorageBackend,
} from "@GestLabs2-0/pactum-core";
import {
  getApproveMilestoneInstructionAsync,
  getCreateFixedAgreementInstructionAsync,
  getProviderAcceptAgreementInstructionAsync,
  getReviewCounterpartyInstructionAsync,
  getSubmitMilestoneInstruction,
} from "@GestLabs2-0/pactum-escrow";
import {
  findAgreementPda,
  findClientPda,
  findOfferPda,
  findPlatformVaultPda,
  findProviderPda,
  getAssociatedTokenAddress,
  toFixedBytes32,
} from "@/lib/solana/accounts";
import { USDC_MINT } from "@/shared/constants";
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
import type { SolanaRpcClient } from "@/types/network";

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
  const ix = await getCreateMarketplaceInstructionAsync({
    payer: signer,
    marketId: BigInt(Date.now()),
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
    return [
      await getInitClientInstructionAsync({
        marketplace: params.marketplacePda,
        userMain: params.userMainAcc,
        authority: signer,
        payer: signer,
      }),
    ];
  }
  return [
    await getInitProviderInstructionAsync({
      marketplace: params.marketplacePda,
      userMain: params.userMainAcc,
      authority: signer,
      payer: signer,
    }),
  ];
}

export async function buildCreateOfferIx(
  wallet: Address,
  params: CreateOfferTxParams,
  rpc: SolanaRpcClient,
): Promise<Instruction[]> {
  const signer = createNoopSigner(wallet);
  const [providerPda] = await findProviderPda({
    marketplace: params.marketplacePda,
    authority: wallet,
  });
  const providerAcc = await fetchMaybeProvider(rpc, providerPda);
  const offerCount = providerAcc.exists
    ? providerAcc.data.offerCount
    : BigInt(0);
  const offerPda = await findOfferPda(providerPda, offerCount);

  const ix = await getCreateOfferInstructionAsync({
    offer: offerPda,
    provider: providerPda,
    marketplace: params.marketplacePda,
    authority: signer,
    payer: signer,
    basePrice: BigInt(params.basePriceUsdc) * USDC_DECIMALS,
    pricingType: PricingType.Fixed,
    approvalWindowSecs: params.approvalWindowSecs,
    bond: BigInt(params.providerBondUsdc) * USDC_DECIMALS,
    juryFee: BigInt(15) * USDC_DECIMALS,
    cancellationPolicy: { windowHours: 24, clientRefundPct: 100 },
    contentRef: toFixedBytes32(params.contentRef || params.stateHash),
  });
  return [ix];
}

export async function buildCreateFixedAgreementIx(
  wallet: Address,
  params: CreateFixedAgreementParams,
): Promise<Instruction[]> {
  const signer = createNoopSigner(wallet);
  const [clientPda] = await findClientPda({
    marketplace: params.marketplacePda,
    authority: wallet,
  });
  const [providerPda] = await findProviderPda({
    marketplace: params.marketplacePda,
    authority: params.providerWallet,
  });
  const nonce = BigInt(Date.now());
  const agreementPda = await findAgreementPda(
    params.offerPda,
    clientPda,
    nonce,
  );
  const clientTokenAccount = await getAssociatedTokenAddress(wallet, USDC_MINT);

  const ix = await getCreateFixedAgreementInstructionAsync({
    clientAuthority: signer,
    payer: signer,
    marketplace: params.marketplacePda,
    client: clientPda,
    provider: providerPda,
    offer: params.offerPda,
    agreement: agreementPda,
    clientTokenAccount,
    usdcMint: USDC_MINT,
    nonce,
    milestoneAmounts: [BigInt(params.totalAmountUsdc) * USDC_DECIMALS],
    stepDurationSecs: BigInt(86_400),
    dealContractHash: null,
  });
  return [ix];
}

export async function buildProviderAcceptAgreementIx(
  wallet: Address,
  params: AgreementActionParams,
): Promise<Instruction[]> {
  if (!params.marketplacePda) return [];
  const signer = createNoopSigner(wallet);
  const [providerPda] = await findProviderPda({
    marketplace: params.marketplacePda,
    authority: wallet,
  });
  const providerTokenAccount = await getAssociatedTokenAddress(
    wallet,
    USDC_MINT,
  );

  const ix = await getProviderAcceptAgreementInstructionAsync({
    providerAuthority: signer,
    provider: providerPda,
    agreement: params.agreementPda,
    providerTokenAccount,
    usdcMint: USDC_MINT,
    expectedContractHash: null,
  });
  return [ix];
}

export async function buildSubmitMilestoneIx(
  wallet: Address,
  params: SubmitMilestoneTxParams,
): Promise<Instruction[]> {
  if (!params.marketplacePda) return [];
  const signer = createNoopSigner(wallet);
  const [providerPda] = await findProviderPda({
    marketplace: params.marketplacePda,
    authority: wallet,
  });

  const ix = getSubmitMilestoneInstruction({
    providerAuthority: signer,
    provider: providerPda,
    agreement: params.agreementPda,
    deliverableHash: toFixedBytes32(params.deliverableHash),
  });
  return [ix];
}

export async function buildApproveMilestoneIx(
  wallet: Address,
  params: AgreementActionParams,
): Promise<Instruction[]> {
  if (!params.marketplacePda || !params.providerWallet) return [];
  const signer = createNoopSigner(wallet);
  const [clientPda] = await findClientPda({
    marketplace: params.marketplacePda,
    authority: wallet,
  });
  const [providerPda] = await findProviderPda({
    marketplace: params.marketplacePda,
    authority: params.providerWallet,
  });
  const [platformVault] = await findPlatformVaultPda();
  const providerTokenAccount = await getAssociatedTokenAddress(
    params.providerWallet,
    USDC_MINT,
  );
  const clientTokenAccount = await getAssociatedTokenAddress(wallet, USDC_MINT);

  const ix = await getApproveMilestoneInstructionAsync({
    clientAuthority: signer,
    client: clientPda,
    provider: providerPda,
    agreement: params.agreementPda,
    platformVault,
    providerTokenAccount,
    clientTokenAccount,
    usdcMint: USDC_MINT,
    rentPayer: params.rentPayer ?? wallet,
  });
  return [ix];
}

export async function buildReviewCounterpartyIx(
  wallet: Address,
  params: ReviewCounterpartyParams,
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

  const ix = await getReviewCounterpartyInstructionAsync({
    reviewer: signer,
    client: clientPda,
    provider: providerPda,
    agreement: params.agreementPda,
    rating: params.rating,
  });
  return [ix];
}
