"use client";

import type { Address } from "@solana/kit";
import { useCallback } from "react";

import { useContractTx } from "@/hooks/contracts/useContractTx";
import {
  buildClaimJuryFeeIx,
  buildCloseDisputeIx,
  buildCommitVoteIx,
  buildEscalateDisputeIx,
  buildLinkEvidenceIx,
  buildOpenDisputeIx,
  buildRevealVoteIx,
  buildStakeJudgeIx,
  buildUnstakeJudgeIx,
} from "@/lib/solana/disputeInstructions";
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

export function useOpenDispute() {
  const { execute, loading } = useContractTx();

  const openDispute = useCallback(
    (params: OpenDisputeParams) =>
      execute(
        (wallet) => buildOpenDisputeIx(wallet, params),
        "Disputa abierta on-chain.",
      ),
    [execute],
  );

  return { openDispute, loading };
}

export function useEscalateDispute() {
  const { execute, loading } = useContractTx();

  const escalateDispute = useCallback(
    (params: EscalateDisputeParams) =>
      execute(
        (wallet) => buildEscalateDisputeIx(wallet, params),
        "Disputa escalada al Jury Pool / Integrador.",
      ),
    [execute],
  );

  return { escalateDispute, loading };
}

export function useStakeJudge() {
  const { execute, loading } = useContractTx();

  const stakeJudge = useCallback(
    (params: StakeJudgeParams) =>
      execute(
        (wallet, rpc) => buildStakeJudgeIx(wallet, params, rpc),
        `Stake de $${params.amountUsdc} USDC depositado.`,
      ),
    [execute],
  );

  return { stakeJudge, loading };
}

export function useUnstakeJudge() {
  const { execute, loading } = useContractTx();

  const unstakeJudge = useCallback(
    (params: UnstakeJudgeParams) =>
      execute(
        (wallet) => buildUnstakeJudgeIx(wallet, params),
        `Stake de $${params.amountUsdc} USDC retirado.`,
      ),
    [execute],
  );

  return { unstakeJudge, loading };
}

export function useLinkEvidence() {
  const { execute, loading } = useContractTx();

  const linkEvidence = useCallback(
    (params: LinkEvidenceParams) =>
      execute(
        (wallet, rpc) => buildLinkEvidenceIx(wallet, params, rpc),
        "Evidencia vinculada a la disputa on-chain.",
      ),
    [execute],
  );

  return { linkEvidence, loading };
}

export function useCommitVote() {
  const { execute, loading } = useContractTx();

  const commitVote = useCallback(
    (params: CommitVoteParams) =>
      execute(
        (wallet) => buildCommitVoteIx(wallet, params),
        "Voto comprometido (commit) on-chain.",
      ),
    [execute],
  );

  return { commitVote, loading };
}

export function useRevealVote() {
  const { execute, loading } = useContractTx();

  const revealVote = useCallback(
    (params: RevealVoteParams & { jurorIndex: number }) =>
      execute(
        (wallet) => buildRevealVoteIx(wallet, params),
        "Voto revelado on-chain.",
      ),
    [execute],
  );

  return { revealVote, loading };
}

export function useClaimJuryFee() {
  const { execute, loading } = useContractTx();

  const claimJuryFee = useCallback(
    (params: ClaimJuryFeeParams) =>
      execute(
        (wallet) => buildClaimJuryFeeIx(wallet, params),
        "Tarifa de jurado reclamada on-chain.",
      ),
    [execute],
  );

  return { claimJuryFee, loading };
}

export function useCloseDispute() {
  const { execute, loading } = useContractTx();

  const closeDispute = useCallback(
    (
      params: Pick<AgreementActionParams, "rentPayer"> & {
        disputePda: Address;
      },
    ) =>
      execute(
        (wallet) => buildCloseDisputeIx(wallet, params),
        "Disputa cerrada on-chain.",
      ),
    [execute],
  );

  return { closeDispute, loading };
}
