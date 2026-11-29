import type { Address, Instruction } from "@solana/kit";
import { createNoopSigner } from "@solana/kit";

import {
  fetchMaybeJudge,
  fetchMaybeUserMainAcc,
  getInitJudgeInstructionAsync,
} from "@GestLabs2-0/pactum-core";
import {
  fetchMaybeDispute,
  findDisputePda,
  getClaimJuryFeeInstructionAsync,
  getCloseDisputeInstructionAsync,
  getCommitVoteInstructionAsync,
  getEscalateDisputeInstructionAsync,
  getLinkEvidenceInstruction,
  getOpenDisputeInstructionAsync,
  getRevealVoteInstructionAsync,
  VoteChoice,
} from "@GestLabs2-0/pactum-disputes";
import {
  getStakeJudgeInstructionAsync,
  getUnstakeJudgeInstructionAsync,
} from "@GestLabs2-0/pactum-treasury";
import {
  findClientPda,
  findJudgePda,
  findProviderPda,
  findUserMainPda,
  getAssociatedTokenAddress,
  toFixedBytes32,
} from "@/lib/solana/accounts";
import { USDC_MINT } from "@/shared/constants";
import type {
  AgreementActionParams,
  ClaimJuryFeeParams,
  CommitVoteParams,
  EscalateDisputeParams,
  LinkEvidenceParams,
  OpenDisputeParams,
  RevealVoteParams,
  StakeJudgeParams,
  UnstakeJudgeParams,
} from "@/types/contracts";
import type { SolanaRpcClient } from "@/types/network";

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
  rpc?: SolanaRpcClient,
): Promise<Instruction[]> {
  if (!params.marketplacePda) return [];
  const signer = createNoopSigner(wallet);
  const instructions: Instruction[] = [];

  if (rpc) {
    const [judgePda] = await findJudgePda({
      marketplace: params.marketplacePda,
      authority: wallet,
    });
    const judgeAcc = await fetchMaybeJudge(rpc, judgePda);
    if (!judgeAcc.exists) {
      let userMain = params.userMainAcc;
      if (!userMain) {
        const [userMainPda] = await findUserMainPda({ authority: wallet });
        const userMainAcc = await fetchMaybeUserMainAcc(rpc, userMainPda);
        if (userMainAcc.exists) {
          userMain = userMainPda;
        }
      }
      instructions.push(
        await getInitJudgeInstructionAsync({
          marketplace: params.marketplacePda,
          userMain,
          authority: signer,
          payer: signer,
        }),
      );
    }
  }

  const userTokenAccount = await getAssociatedTokenAddress(wallet, USDC_MINT);

  const stakeIx = await getStakeJudgeInstructionAsync({
    authority: signer,
    marketplace: params.marketplacePda,
    userTokenAccount,
    usdcMint: USDC_MINT,
    amount: BigInt(params.amountUsdc) * USDC_DECIMALS,
    poolId: params.poolId ?? 0,
    leafIndex: params.leafIndex ?? 0,
  });
  instructions.push(stakeIx);
  return instructions;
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

export async function buildLinkEvidenceIx(
  wallet: Address,
  params: LinkEvidenceParams,
  rpc: SolanaRpcClient,
): Promise<Instruction[]> {
  const disputeAcc = await fetchMaybeDispute(rpc, params.disputePda);
  if (!disputeAcc.exists) return [];
  const signer = createNoopSigner(wallet);

  const ix = getLinkEvidenceInstruction({
    dispute: params.disputePda,
    client: disputeAcc.data.client,
    provider: disputeAcc.data.provider,
    signer,
    evidenceHash: toFixedBytes32(params.evidenceHash),
  });
  return [ix];
}

function toVoteChoice(choice: RevealVoteParams["choice"]): VoteChoice {
  if (choice === "ClientWins") return VoteChoice.ClientWins;
  if (choice === "ProviderWins") return VoteChoice.ProviderWins;
  return VoteChoice.NoFault;
}

export async function buildCommitVoteIx(
  wallet: Address,
  params: CommitVoteParams,
): Promise<Instruction[]> {
  const signer = createNoopSigner(wallet);
  const [judgePda] = await findJudgePda({
    marketplace: params.marketplacePda,
    authority: wallet,
  });

  const ix = await getCommitVoteInstructionAsync({
    dispute: params.disputePda,
    judge: judgePda,
    voteRecord: params.voteRecordPda,
    authority: signer,
    jurorIndex: params.jurorIndex,
    commitHash: toFixedBytes32(params.commitHash),
  });
  return [ix];
}

export async function buildRevealVoteIx(
  wallet: Address,
  params: RevealVoteParams & { jurorIndex: number },
): Promise<Instruction[]> {
  const signer = createNoopSigner(wallet);
  const [judgePda] = await findJudgePda({
    marketplace: params.marketplacePda,
    authority: wallet,
  });

  const ix = await getRevealVoteInstructionAsync({
    dispute: params.disputePda,
    judge: judgePda,
    voteRecord: params.voteRecordPda,
    authority: signer,
    jurorIndex: params.jurorIndex,
    choice: toVoteChoice(params.choice),
    salt: toFixedBytes32(params.salt),
  });
  return [ix];
}

export async function buildClaimJuryFeeIx(
  wallet: Address,
  params: ClaimJuryFeeParams,
): Promise<Instruction[]> {
  const signer = createNoopSigner(wallet);
  const judgeTokenAccount = await getAssociatedTokenAddress(wallet, USDC_MINT);

  const ix = await getClaimJuryFeeInstructionAsync({
    dispute: params.disputePda,
    marketplace: params.marketplacePda,
    voteRecord: params.voteRecordPda,
    feeVault: params.feeVault,
    judgeTokenAccount,
    authority: signer,
    jurorIndex: params.jurorIndex,
  });
  return [ix];
}

export async function buildCloseDisputeIx(
  wallet: Address,
  params: Pick<AgreementActionParams, "rentPayer"> & { disputePda: Address },
): Promise<Instruction[]> {
  const ix = await getCloseDisputeInstructionAsync({
    dispute: params.disputePda,
    rentPayer: params.rentPayer ?? wallet,
  });
  return [ix];
}

export { findDisputePda };
