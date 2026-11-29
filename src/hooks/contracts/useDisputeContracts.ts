"use client";

import { useCallback } from "react";

import { useContractTx } from "@/hooks/contracts/useContractTx";
import {
  buildEscalateDisputeIx,
  buildOpenDisputeIx,
  buildStakeJudgeIx,
  buildUnstakeJudgeIx,
} from "@/lib/solana/disputeInstructions";
import type {
  EscalateDisputeParams,
  OpenDisputeParams,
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
        (wallet) => buildStakeJudgeIx(wallet, params),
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
