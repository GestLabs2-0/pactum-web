"use client";

import { useCallback } from "react";

import { useContractTx } from "@/hooks/contracts/useContractTx";
import {
  buildApproveMilestoneIx,
  buildCancelAgreementIx,
  buildClaimMilestoneIx,
  buildCreateFixedAgreementIx,
  buildProposeAgreementIx,
  buildProviderAcceptAgreementIx,
  buildProviderRejectAgreementIx,
  buildReviewCounterpartyIx,
  buildSubmitMilestoneIx,
} from "@/lib/solana/pactumInstructions";
import type {
  AgreementActionParams,
  CreateFixedAgreementParams,
  ProposeAgreementParams,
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

export function useProposeAgreement() {
  const { execute, loading } = useContractTx();

  const proposeAgreement = useCallback(
    (params: ProposeAgreementParams) =>
      execute(
        (wallet) => buildProposeAgreementIx(wallet, params),
        "Propuesta de acuerdo enviada on-chain.",
      ),
    [execute],
  );

  return { proposeAgreement, loading };
}

export function useProviderRejectAgreement() {
  const { execute, loading } = useContractTx();

  const rejectAgreement = useCallback(
    (params: AgreementActionParams) =>
      execute(
        (wallet) => buildProviderRejectAgreementIx(wallet, params),
        "Acuerdo rechazado y fondos devueltos.",
      ),
    [execute],
  );

  return { rejectAgreement, loading };
}

export function useCancelAgreement() {
  const { execute, loading } = useContractTx();

  const cancelAgreement = useCallback(
    (params: AgreementActionParams) =>
      execute(
        (wallet) => buildCancelAgreementIx(wallet, params),
        "Acuerdo cancelado on-chain.",
      ),
    [execute],
  );

  return { cancelAgreement, loading };
}

export function useClaimMilestone() {
  const { execute, loading } = useContractTx();

  const claimMilestone = useCallback(
    (params: AgreementActionParams) =>
      execute(
        (wallet) => buildClaimMilestoneIx(wallet, params),
        "Hito reclamado y fondos liberados.",
      ),
    [execute],
  );

  return { claimMilestone, loading };
}
