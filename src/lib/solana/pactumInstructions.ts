import type { Address, Instruction } from "@solana/kit";
import { createNoopSigner } from "@solana/kit";

import {
  DisputeMode as CoreDisputeMode,
  fetchMaybeProvider,
  fetchMaybeUserMainAcc,
  getCloseOfferInstruction,
  getCreateMarketplaceInstructionAsync,
  getCreateOfferInstructionAsync,
  getInitClientInstructionAsync,
  getInitProviderInstructionAsync,
  getUpdateOfferInstruction,
  IdentityPolicy,
  IntegratorPolicy,
  PricingType,
  StorageBackend,
} from "@GestLabs2-0/pactum-core";
import {
  getApproveMilestoneInstructionAsync,
  getCancelAgreementInstructionAsync,
  getClaimMilestoneInstructionAsync,
  getCreateFixedAgreementInstructionAsync,
  getProposeAgreementInstructionAsync,
  getProviderAcceptAgreementInstructionAsync,
  getProviderRejectAgreementInstructionAsync,
  getReviewCounterpartyInstructionAsync,
  getSubmitMilestoneInstruction,
} from "@GestLabs2-0/pactum-escrow";
import {
  findAgreementPda,
  findClientPda,
  findOfferPda,
  findPlatformVaultPda,
  findProviderPda,
  findUserMainPda,
  getAssociatedTokenAddress,
  toFixedBytes32,
} from "@/lib/solana/accounts";
import { USDC_MINT } from "@/shared/constants";
import type { DisputeMode } from "@/types/console";
import type {
  AgreementActionParams,
  CloseOfferParams,
  CreateFixedAgreementParams,
  CreateOfferTxParams,
  InitMarketplaceParams,
  InitRoleParams,
  ProposeAgreementParams,
  ReviewCounterpartyParams,
  SubmitMilestoneTxParams,
  UpdateOfferParams,
} from "@/types/contracts";
import type { SolanaRpcClient } from "@/types/network";

const USDC_DECIMALS = BigInt(1_000_000);

function toDisputeMode(mode: DisputeMode): CoreDisputeMode {
  if (mode === "DecentralizedJury") return CoreDisputeMode.DecentralizedJury;
  if (mode === "Hybrid") return CoreDisputeMode.Hybrid;
  return CoreDisputeMode.IntegratorOnly;
}

async function resolveOptionalUserMain(
  wallet: Address,
  explicit?: Address,
  rpc?: SolanaRpcClient,
): Promise<Address | undefined> {
  if (explicit) return explicit;
  if (!rpc) return undefined;
  const [userMainPda] = await findUserMainPda({ authority: wallet });
  const acc = await fetchMaybeUserMainAcc(rpc, userMainPda);
  return acc.exists ? userMainPda : undefined;
}

export async function buildInitMarketplaceIx(
  wallet: Address,
  params: InitMarketplaceParams,
): Promise<Instruction[]> {
  const signer = createNoopSigner(wallet);
  const ix = await getCreateMarketplaceInstructionAsync({
    payer: signer,
    marketId: BigInt(params.marketId ?? Date.now()),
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
    minJudgeStake: BigInt(params.minJudgeStakeUsdc ?? 100) * USDC_DECIMALS,
    maxJudgeStake: BigInt(params.maxJudgeStakeUsdc ?? 10_000) * USDC_DECIMALS,
    minJuryFee: BigInt(Math.max(1, params.minJuryFeeUsdc)) * USDC_DECIMALS,
    providerCancellationPenaltyPct: params.providerCancellationPenaltyPct ?? 10,
  });
  return [ix];
}

export async function buildInitRoleIx(
  wallet: Address,
  params: InitRoleParams,
  rpc?: SolanaRpcClient,
): Promise<Instruction[]> {
  const signer = createNoopSigner(wallet);
  const userMain = await resolveOptionalUserMain(
    wallet,
    params.userMainAcc,
    rpc,
  );
  if (params.role === "client") {
    return [
      await getInitClientInstructionAsync({
        marketplace: params.marketplacePda,
        userMain,
        authority: signer,
        payer: signer,
      }),
    ];
  }
  return [
    await getInitProviderInstructionAsync({
      marketplace: params.marketplacePda,
      userMain,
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
  const offerCount = providerAcc.exists ? providerAcc.data.offerCount : 0;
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
    juryFee: BigInt(params.juryFeeUsdc ?? 15) * USDC_DECIMALS,
    cancellationPolicy: {
      windowHours: params.cancellationWindowHours ?? 24,
      clientRefundPct: params.clientRefundPct ?? 100,
    },
    contentRef: toFixedBytes32(params.contentRef || params.stateHash),
  });
  return [ix];
}

export async function buildUpdateOfferIx(
  wallet: Address,
  params: UpdateOfferParams,
): Promise<Instruction[]> {
  const signer = createNoopSigner(wallet);
  const [providerPda] = await findProviderPda({
    marketplace: params.marketplacePda,
    authority: wallet,
  });
  const ix = getUpdateOfferInstruction({
    offer: params.offerPda,
    provider: providerPda,
    authority: signer,
    basePrice:
      params.basePriceUsdc !== undefined
        ? BigInt(params.basePriceUsdc) * USDC_DECIMALS
        : null,
    bond:
      params.bondUsdc !== undefined
        ? BigInt(params.bondUsdc) * USDC_DECIMALS
        : null,
    cancellationPolicy: null,
    contentRef: params.contentRef ? toFixedBytes32(params.contentRef) : null,
    isActive: params.active ?? null,
  });
  return [ix];
}

export async function buildCloseOfferIx(
  wallet: Address,
  params: CloseOfferParams,
): Promise<Instruction[]> {
  const signer = createNoopSigner(wallet);
  const [providerPda] = await findProviderPda({
    marketplace: params.marketplacePda,
    authority: wallet,
  });
  const ix = getCloseOfferInstruction({
    offer: params.offerPda,
    provider: providerPda,
    authority: signer,
    rentPayer: params.rentPayer ?? wallet,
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
  const nonce = BigInt(params.nonce ?? Date.now());
  const agreementPda = await findAgreementPda(
    params.offerPda,
    clientPda,
    nonce,
  );
  const clientTokenAccount = await getAssociatedTokenAddress(wallet, USDC_MINT);
  const milestoneAmounts = (
    params.milestoneAmountsUsdc?.length
      ? params.milestoneAmountsUsdc
      : [params.totalAmountUsdc]
  ).map((amt) => BigInt(amt) * USDC_DECIMALS);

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
    milestoneAmounts,
    stepDurationSecs: BigInt(params.stepDurationSecs ?? 86_400),
    dealContractHash: params.dealContractHash
      ? toFixedBytes32(params.dealContractHash)
      : null,
  });
  return [ix];
}

export async function buildProposeAgreementIx(
  wallet: Address,
  params: ProposeAgreementParams,
): Promise<Instruction[]> {
  const signer = createNoopSigner(wallet);
  const [providerPda] = await findProviderPda({
    marketplace: params.marketplacePda,
    authority: wallet,
  });
  const [clientPda] = await findClientPda({
    marketplace: params.marketplacePda,
    authority: params.providerWallet,
  });
  const nonce = BigInt(params.nonce ?? Date.now());
  const agreementPda = await findAgreementPda(
    params.offerPda,
    clientPda,
    nonce,
  );
  const providerTokenAccount = await getAssociatedTokenAddress(
    wallet,
    USDC_MINT,
  );

  const ix = await getProposeAgreementInstructionAsync({
    providerAuthority: signer,
    payer: signer,
    marketplace: params.marketplacePda,
    provider: providerPda,
    client: clientPda,
    offer: params.offerPda,
    agreement: agreementPda,
    providerTokenAccount,
    usdcMint: USDC_MINT,
    nonce,
    milestoneAmounts: params.milestoneAmountsUsdc.map(
      (amt) => BigInt(amt) * USDC_DECIMALS,
    ),
    stepDurationSecs: BigInt(params.stepDurationSecs),
    dealContractHash: params.dealContractHash
      ? toFixedBytes32(params.dealContractHash)
      : null,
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

export async function buildProviderRejectAgreementIx(
  wallet: Address,
  params: AgreementActionParams,
): Promise<Instruction[]> {
  if (!params.marketplacePda || !params.clientWallet) return [];
  const signer = createNoopSigner(wallet);
  const [providerPda] = await findProviderPda({
    marketplace: params.marketplacePda,
    authority: wallet,
  });
  const [clientPda] = await findClientPda({
    marketplace: params.marketplacePda,
    authority: params.clientWallet,
  });
  const clientTokenAccount = await getAssociatedTokenAddress(
    params.clientWallet,
    USDC_MINT,
  );

  const ix = await getProviderRejectAgreementInstructionAsync({
    providerAuthority: signer,
    provider: providerPda,
    client: clientPda,
    agreement: params.agreementPda,
    clientTokenAccount,
    usdcMint: USDC_MINT,
    rentPayer: params.rentPayer ?? params.clientWallet,
  });
  return [ix];
}

export async function buildCancelAgreementIx(
  wallet: Address,
  params: AgreementActionParams,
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
  const clientTokenAccount = await getAssociatedTokenAddress(
    params.clientWallet,
    USDC_MINT,
  );
  const providerTokenAccount = await getAssociatedTokenAddress(
    params.providerWallet,
    USDC_MINT,
  );

  const ix = await getCancelAgreementInstructionAsync({
    caller: signer,
    client: clientPda,
    provider: providerPda,
    agreement: params.agreementPda,
    clientTokenAccount,
    providerTokenAccount,
    usdcMint: USDC_MINT,
    rentPayer: params.rentPayer ?? params.clientWallet,
  });
  return [ix];
}

export async function buildClaimMilestoneIx(
  wallet: Address,
  params: AgreementActionParams,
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
  const [platformVault] = await findPlatformVaultPda();
  const providerTokenAccount = await getAssociatedTokenAddress(
    params.providerWallet,
    USDC_MINT,
  );
  const clientTokenAccount = await getAssociatedTokenAddress(
    params.clientWallet,
    USDC_MINT,
  );

  const ix = await getClaimMilestoneInstructionAsync({
    caller: signer,
    client: clientPda,
    provider: providerPda,
    agreement: params.agreementPda,
    platformVault,
    providerTokenAccount,
    clientTokenAccount,
    usdcMint: USDC_MINT,
    rentPayer: params.rentPayer ?? params.clientWallet,
  });
  return [ix];
}
