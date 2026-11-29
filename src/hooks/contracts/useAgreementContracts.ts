"use client";

import { useCallback } from "react";

import { useContractTx } from "@/hooks/contracts/useContractTx";
import {
  buildApproveMilestoneIx,
  buildCreateFixedAgreementIx,
  buildProviderAcceptAgreementIx,
  buildReviewCounterpartyIx,
  buildSubmitMilestoneIx,
} from "@/lib/solana/pactumInstructions";
import type {
  AgreementActionParams,
  CreateFixedAgreementParams,
  ReviewCounterpartyParams,
  SubmitMilestoneTxParams,
} from "@/types/contracts";

export function useCreateFixedAgreement() {
  const { execute, loading } = useContractTx();

  const createFixedAgreement = useCallback(
    (params: CreateFixedAgreementParams) =>
      execute(
        (wallet) => buildCreateFixedAgreementIx(wallet, params),
        "Acuerdo creado y financiado en escrow.",
      ),
    [execute],
  );

  return { createFixedAgreement, loading };
}

export function useProviderAcceptAgreement() {
  const { execute, loading } = useContractTx();

  const acceptAgreement = useCallback(
    (params: AgreementActionParams) =>
      execute(
        (wallet) => buildProviderAcceptAgreementIx(wallet, params),
        "Acuerdo aceptado y bono depositado.",
      ),
    [execute],
  );

  return { acceptAgreement, loading };
}

export function useSubmitMilestone() {
  const { execute, loading } = useContractTx();

  const submitMilestone = useCallback(
    (params: SubmitMilestoneTxParams) =>
      execute(
        (wallet) => buildSubmitMilestoneIx(wallet, params),
        "Entregable enviado on-chain.",
      ),
    [execute],
  );

  return { submitMilestone, loading };
}

export function useApproveMilestone() {
  const { execute, loading } = useContractTx();

  const approveMilestone = useCallback(
    (params: AgreementActionParams) =>
      execute(
        (wallet) => buildApproveMilestoneIx(wallet, params),
        "Entrega aprobada y fondos liberados.",
      ),
    [execute],
  );

  return { approveMilestone, loading };
}

export function useReviewCounterparty() {
  const { execute, loading } = useContractTx();

  const reviewCounterparty = useCallback(
    (params: ReviewCounterpartyParams) =>
      execute(
        (wallet) => buildReviewCounterpartyIx(wallet, params),
        "Reseña registrada on-chain.",
      ),
    [execute],
  );

  return { reviewCounterparty, loading };
}
