"use client";

import { address, isAddress } from "@solana/kit";
import Link from "next/link";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import { AgreementStatusBadge } from "@/components/agreements/AgreementStatusBadge";
import { DeliverableForm } from "@/components/agreements/DeliverableForm";
import { ReviewForm } from "@/components/agreements/ReviewForm";
import {
  useApproveMilestone,
  useProviderAcceptAgreement,
  useReviewCounterparty,
  useSubmitMilestone,
} from "@/hooks/contracts/useAgreementContracts";
import { useWalletContext } from "@/hooks/useWallet";
import {
  FALLBACK_AGREEMENTS,
  fetchAgreementByPda,
  postAgreementDeliverable,
} from "@/lib/api/agreements";
import type {
  AgreementItem,
  FixedAgreementStatus,
  SubmitDeliverableInput,
  SubmitReviewInput,
} from "@/types/agreement";

const TIMELINE: FixedAgreementStatus[] = [
  "Pending",
  "Funded",
  "Submitted",
  "Completed",
];

export function AgreementDetailView({ pda }: { pda: string }) {
  const { isAuthenticated, getAccessToken } = useWalletContext();
  const { acceptAgreement, loading: txAccept } = useProviderAcceptAgreement();
  const { submitMilestone, loading: txSubmit } = useSubmitMilestone();
  const { approveMilestone, loading: txApprove } = useApproveMilestone();
  const { reviewCounterparty, loading: txReview } = useReviewCounterparty();

  const [agreement, setAgreement] = useState<AgreementItem>(
    () =>
      FALLBACK_AGREEMENTS.find((item) => item.pda === pda) ??
      FALLBACK_AGREEMENTS[0],
  );
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    void (async () => {
      const token = isAuthenticated ? await getAccessToken() : null;
      const item = await fetchAgreementByPda(pda, token);
      setAgreement(item);
    })();
  }, [getAccessToken, isAuthenticated, pda]);

  const handleAccept = async () => {
    if (isAddress(agreement.pda)) {
      const res = await acceptAgreement({
        agreementPda: address(agreement.pda),
      });
      if (!res.status) return;
    }
    setAgreement((prev) => ({ ...prev, status: "Funded" }));
    toast.success("Acuerdo aceptado y bono depositado en bóveda.");
  };

  const handleDeliverable = async (input: SubmitDeliverableInput) => {
    setBusy(true);
    try {
      const token = isAuthenticated ? await getAccessToken() : null;
      const hash = await postAgreementDeliverable(agreement.pda, input, token);
      if (isAddress(agreement.pda)) {
        const res = await submitMilestone({
          agreementPda: address(agreement.pda),
          deliverableHash: hash,
        });
        if (!res.status) return;
      }
      setAgreement((prev) => ({
        ...prev,
        status: "Submitted",
        deliverable: { ...input, deliverableHash: hash },
      }));
      toast.success("Entregable registrado para revisión del cliente.");
    } finally {
      setBusy(false);
    }
  };

  const handleApprove = async () => {
    if (isAddress(agreement.pda)) {
      const res = await approveMilestone({
        agreementPda: address(agreement.pda),
      });
      if (!res.status) return;
    }
    setAgreement((prev) => ({ ...prev, status: "Completed" }));
    toast.success("Entrega aprobada y fondos liberados al proveedor.");
  };

  const handleDispute = async () => {
    setAgreement((prev) => ({ ...prev, status: "Disputed" }));
    toast.info("Disputa abierta. Los fondos permanecen congelados en escrow.");
  };

  const handleReview = async (input: SubmitReviewInput) => {
    if (isAddress(agreement.pda)) {
      const res = await reviewCounterparty({
        agreementPda: address(agreement.pda),
        rating: input.rating,
      });
      if (!res.status) return;
    }
    setAgreement((prev) => ({
      ...prev,
      clientReviewed: prev.role === "client" ? true : prev.clientReviewed,
      providerReviewed: prev.role === "provider" ? true : prev.providerReviewed,
    }));
    toast.success("Reseña registrada en el perfil portable.");
  };

  const alreadyReviewed =
    agreement.role === "client"
      ? agreement.clientReviewed
      : agreement.providerReviewed;
  const anyLoading = busy || txAccept || txSubmit || txApprove || txReview;

  return (
    <div className="space-y-6">
      <section className="bg-[#F7FFF3] border border-[#331E36]/14 rounded-[20px] p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="landing-display text-xl font-medium text-[#331E36]">
              {agreement.offerTitle}
            </h2>
            <p className="font-mono text-xs text-[#331E36]/65 mt-1 break-all">
              Acuerdo: {agreement.pda} · Bóveda: {agreement.vaultPda}
            </p>
          </div>
          <AgreementStatusBadge status={agreement.status} />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          {TIMELINE.map((step) => {
            const reached =
              TIMELINE.indexOf(step) <= TIMELINE.indexOf(agreement.status);
            return (
              <div
                key={step}
                className={`rounded-xl border px-3 py-2 font-mono text-xs ${reached ? "bg-[#41337A] border-[#41337A] text-[#ECFEE8] font-medium" : "bg-[#ECFEE8] border-[#331E36]/15 text-[#331E36]/55"}`}
              >
                {step}
              </div>
            );
          })}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-[#331E36]/12 text-sm">
          <div>
            <span className="block font-mono text-[10px] text-[#331E36]/60">
              MONTO TOTAL
            </span>
            <span className="font-mono tnum font-medium text-[#331E36]">
              ${agreement.totalAmountUsdc} USDC
            </span>
          </div>
          <div>
            <span className="block font-mono text-[10px] text-[#331E36]/60">
              BONO PROVEEDOR
            </span>
            <span className="font-mono tnum font-medium text-[#41337A]">
              ${agreement.providerBondUsdc} USDC
            </span>
          </div>
          <div>
            <span className="block font-mono text-[10px] text-[#331E36]/60">
              BONO CLIENTE
            </span>
            <span className="font-mono tnum font-medium text-[#331E36]/80">
              ${agreement.clientBondUsdc} USDC
            </span>
          </div>
        </div>
      </section>

      {agreement.deliverable && (
        <section className="bg-[#F7FFF3] border border-[#331E36]/14 rounded-[20px] p-6 space-y-2">
          <div className="font-mono text-[11px] font-medium text-[#41337A] uppercase">
            Entregable registrado
          </div>
          <p className="text-sm text-[#331E36]">
            {agreement.deliverable.summary}
          </p>
          <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-[#331E36]/65">
            <span>Hash: {agreement.deliverable.deliverableHash}</span>
            <a
              href={agreement.deliverable.url}
              target="_blank"
              rel="noreferrer"
              className="text-[#41337A] hover:underline"
            >
              Abrir evidencia ↗
            </a>
          </div>
        </section>
      )}

      <section className="bg-[#F7FFF3] border border-[#331E36]/14 rounded-[20px] p-6 space-y-4">
        <div className="font-mono text-[11px] font-medium text-[#41337A] uppercase">
          Acciones disponibles (
          {agreement.role === "client" ? "Cliente" : "Proveedor"})
        </div>
        {agreement.status === "Pending" && agreement.role === "provider" && (
          <button
            type="button"
            disabled={anyLoading}
            onClick={() => void handleAccept()}
            className="bg-[#331E36] hover:bg-[#41337A] disabled:opacity-60 text-[#ECFEE8] text-xs font-medium px-5 py-2.5 rounded-full cursor-pointer"
          >
            Aceptar y depositar bono (${agreement.providerBondUsdc} USDC)
          </button>
        )}
        {agreement.status === "Funded" && agreement.role === "provider" && (
          <DeliverableForm
            submitting={anyLoading}
            onSubmit={handleDeliverable}
          />
        )}
        {agreement.status === "Submitted" && agreement.role === "client" && (
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              disabled={anyLoading}
              onClick={() => void handleApprove()}
              className="bg-[#331E36] hover:bg-[#41337A] disabled:opacity-60 text-[#ECFEE8] text-xs font-medium px-5 py-2.5 rounded-full cursor-pointer"
            >
              Aprobar entrega y liberar fondos
            </button>
            <button
              type="button"
              disabled={anyLoading}
              onClick={() => void handleDispute()}
              className="border border-[#331E36]/30 text-[#331E36] hover:bg-[#C2EFEB] text-xs font-medium px-4 py-2.5 rounded-full cursor-pointer"
            >
              Abrir disputa
            </button>
          </div>
        )}
        {agreement.status === "Completed" && !alreadyReviewed && (
          <ReviewForm submitting={anyLoading} onSubmit={handleReview} />
        )}
        {agreement.status === "Completed" && alreadyReviewed && (
          <p className="text-sm text-[#331E36] font-medium">
            Acuerdo completado y reseña publicada.
          </p>
        )}
        {agreement.status === "Disputed" && (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-[#331E36]/80">
              Acuerdo en disputa: fondos congelados mientras se negocia en P2P o
              escala al jurado o integrador.
            </p>
            <Link
              href={`/disputes/${agreement.pda}`}
              className="bg-[#331E36] hover:bg-[#41337A] text-[#ECFEE8] text-xs font-medium px-4 py-2 rounded-full"
            >
              Abrir zona de disputa →
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
