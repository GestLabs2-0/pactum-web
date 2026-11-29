"use client";

import { address, isAddress } from "@solana/kit";
import Link from "next/link";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import { AgreementDetailSkeleton } from "@/components/agreements/AgreementDetailSkeleton";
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
import { agreementsApi } from "@/lib/api/AgreementsApiCalls";
import type {
  AgreementItem,
  FixedAgreementStatus,
  SubmitDeliverableInput,
  SubmitReviewInput,
} from "@/types/agreement";
import type { ApiAgreementDetail } from "@/types/api";

function mapAgreementDetail(
  detail: ApiAgreementDetail,
  userWallet: string | null,
): AgreementItem {
  const amount = Number(detail.totalAmount);
  const providerAuth = detail.marketplaceProvider?.authority ?? "";
  const clientAuth = detail.marketplaceClient?.authority ?? "";
  const isProvider = Boolean(userWallet && providerAuth === userWallet);

  return {
    pda: detail.pda,
    vaultPda: detail.vaultPda,
    offerTitle: detail.offer?.metadata?.title ?? "Acuerdo Pactum",
    counterpartyWallet: isProvider ? clientAuth : providerAuth,
    role: isProvider ? "provider" : "client",
    totalAmountUsdc: Number.isFinite(amount) ? amount / 1_000_000 : 0,
    providerBondUsdc: 0,
    clientBondUsdc: 0,
    status: detail.status as FixedAgreementStatus,
    deliverable: detail.deliverableNote
      ? {
          summary: detail.deliverableNote.summary,
          url: detail.deliverableNote.url ?? "",
          deliverableHash: detail.deliverableHash ?? "",
        }
      : undefined,
    clientReviewed: detail.clientReviewed,
    providerReviewed: detail.providerReviewed,
  };
}

const TIMELINE: FixedAgreementStatus[] = [
  "Pending",
  "Funded",
  "Submitted",
  "Completed",
];

export function AgreementDetailView({ pda }: { pda: string }) {
  const { userWallet } = useWalletContext();
  const { acceptAgreement, loading: txAccept } = useProviderAcceptAgreement();
  const { submitMilestone, loading: txSubmit } = useSubmitMilestone();
  const { approveMilestone, loading: txApprove } = useApproveMilestone();
  const { reviewCounterparty, loading: txReview } = useReviewCounterparty();

  const [agreement, setAgreement] = useState<AgreementItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;
    void (async () => {
      setLoading(true);
      setError(null);
      const res = await agreementsApi.getByPda(pda);
      if (!active) return;

      if (!res.status || !res.data) {
        const msg = Array.isArray(res.message)
          ? res.message.join(", ")
          : res.message || "No se pudo cargar el acuerdo.";
        setError(msg);
        setAgreement(null);
        toast.error(msg);
      } else {
        setAgreement(mapAgreementDetail(res.data, userWallet));
      }
      setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, [pda, userWallet]);

  const handleAccept = async () => {
    if (!agreement) return;
    if (isAddress(agreement.pda)) {
      const res = await acceptAgreement({
        agreementPda: address(agreement.pda),
      });
      if (!res.status) return;
    }
    setAgreement((prev) => (prev ? { ...prev, status: "Funded" } : prev));
    toast.success("Acuerdo aceptado y bono depositado en bóveda.");
  };

  const handleDeliverable = async (input: SubmitDeliverableInput) => {
    if (!agreement) return;
    setBusy(true);
    try {
      const res = await agreementsApi.submitDeliverable(agreement.pda, {
        summary: input.summary,
        url: input.url || undefined,
      });

      if (!res.status || !res.data) {
        const msg = Array.isArray(res.message)
          ? res.message.join(", ")
          : res.message || "No se pudo registrar el entregable.";
        toast.error(msg);
        return;
      }

      const hash = res.data.deliverableHash;
      if (isAddress(agreement.pda)) {
        const tx = await submitMilestone({
          agreementPda: address(agreement.pda),
          deliverableHash: hash,
        });
        if (!tx.status) return;
      }
      setAgreement((prev) =>
        prev
          ? {
              ...prev,
              status: "Submitted",
              deliverable: { ...input, deliverableHash: hash },
            }
          : prev,
      );
      toast.success("Entregable registrado para revisión del cliente.");
    } finally {
      setBusy(false);
    }
  };

  const handleApprove = async () => {
    if (!agreement) return;
    if (isAddress(agreement.pda)) {
      const res = await approveMilestone({
        agreementPda: address(agreement.pda),
      });
      if (!res.status) return;
    }
    setAgreement((prev) => (prev ? { ...prev, status: "Completed" } : prev));
    toast.success("Entrega aprobada y fondos liberados al proveedor.");
  };

  const handleDispute = async () => {
    setAgreement((prev) => (prev ? { ...prev, status: "Disputed" } : prev));
    toast.info("Disputa abierta. Los fondos permanecen congelados en escrow.");
  };

  const handleReview = async (input: SubmitReviewInput) => {
    if (!agreement) return;
    setBusy(true);
    try {
      const reviewRes = await agreementsApi.createReview(agreement.pda, {
        rating: input.rating,
        comment: input.comment,
      });
      if (!reviewRes.status) {
        const msg = Array.isArray(reviewRes.message)
          ? reviewRes.message.join(", ")
          : reviewRes.message || "No se pudo registrar la reseña.";
        toast.error(msg);
        return;
      }

      if (isAddress(agreement.pda)) {
        const res = await reviewCounterparty({
          agreementPda: address(agreement.pda),
          rating: input.rating,
        });
        if (!res.status) return;
      }
      setAgreement((prev) =>
        prev
          ? {
              ...prev,
              clientReviewed:
                prev.role === "client" ? true : prev.clientReviewed,
              providerReviewed:
                prev.role === "provider" ? true : prev.providerReviewed,
            }
          : prev,
      );
      toast.success("Reseña registrada en el perfil portable.");
    } finally {
      setBusy(false);
    }
  };

  if (loading) {
    return <AgreementDetailSkeleton />;
  }

  if (error || !agreement) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-sm text-red-700">
        {error ?? "Acuerdo no encontrado."}
      </div>
    );
  }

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
