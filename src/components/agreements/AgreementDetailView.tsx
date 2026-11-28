"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import { AgreementStatusBadge } from "@/components/agreements/AgreementStatusBadge";
import { DeliverableForm } from "@/components/agreements/DeliverableForm";
import { ReviewForm } from "@/components/agreements/ReviewForm";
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
} from "@/types/agreement";

const TIMELINE: FixedAgreementStatus[] = [
  "Pending",
  "Funded",
  "Submitted",
  "Completed",
];

export function AgreementDetailView({ pda }: { pda: string }) {
  const { isAuthenticated, getAccessToken } = useWalletContext();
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
    setAgreement((prev) => ({ ...prev, status: "Funded" }));
    toast.success("Acuerdo aceptado y bono depositado en bóveda.");
  };

  const handleDeliverable = async (input: SubmitDeliverableInput) => {
    setBusy(true);
    try {
      const token = isAuthenticated ? await getAccessToken() : null;
      const hash = await postAgreementDeliverable(agreement.pda, input, token);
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
    setAgreement((prev) => ({ ...prev, status: "Completed" }));
    toast.success("Entrega aprobada y fondos liberados al proveedor.");
  };

  const handleDispute = async () => {
    setAgreement((prev) => ({ ...prev, status: "Disputed" }));
    toast.info("Disputa abierta. Los fondos permanecen congelados en escrow.");
  };

  const handleReview = async () => {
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

  return (
    <div className="space-y-6">
      <section className="bg-white border border-[#E3E8EE] rounded-2xl p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#0F172A]">
              {agreement.offerTitle}
            </h2>
            <p className="font-mono text-xs text-[#64748B] mt-1 break-all">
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
                className={`rounded-xl border px-3 py-2 font-mono text-xs ${
                  reached
                    ? "bg-[#EEF2FF] border-[#C7D2FE] text-[#4F46E5] font-semibold"
                    : "bg-[#F8FAFC] border-[#E2E8F0] text-[#94A3B8]"
                }`}
              >
                {step}
              </div>
            );
          })}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-[#F1F5F9] text-sm">
          <div>
            <span className="block font-mono text-[10px] text-[#64748B]">
              MONTO TOTAL
            </span>
            <span className="font-mono font-bold text-[#0F172A]">
              ${agreement.totalAmountUsdc} USDC
            </span>
          </div>
          <div>
            <span className="block font-mono text-[10px] text-[#64748B]">
              BONO PROVEEDOR
            </span>
            <span className="font-mono font-semibold text-[#059669]">
              ${agreement.providerBondUsdc} USDC
            </span>
          </div>
          <div>
            <span className="block font-mono text-[10px] text-[#64748B]">
              BONO CLIENTE
            </span>
            <span className="font-mono font-semibold text-[#475569]">
              ${agreement.clientBondUsdc} USDC
            </span>
          </div>
        </div>
      </section>

      {agreement.deliverable && (
        <section className="bg-white border border-[#E3E8EE] rounded-2xl p-6 space-y-2">
          <div className="font-mono text-[11px] font-semibold text-[#4F46E5] uppercase">
            Entregable registrado
          </div>
          <p className="text-sm text-[#0F172A]">
            {agreement.deliverable.summary}
          </p>
          <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-[#64748B]">
            <span>Hash: {agreement.deliverable.deliverableHash}</span>
            <a
              href={agreement.deliverable.url}
              target="_blank"
              rel="noreferrer"
              className="text-[#4F46E5] hover:underline"
            >
              Abrir evidencia ↗
            </a>
          </div>
        </section>
      )}

      <section className="bg-white border border-[#E3E8EE] rounded-2xl p-6 space-y-4">
        <div className="font-mono text-[11px] font-semibold text-[#4F46E5] uppercase">
          Acciones disponibles (
          {agreement.role === "client" ? "Cliente" : "Proveedor"})
        </div>
        {agreement.status === "Pending" && agreement.role === "provider" && (
          <button
            type="button"
            onClick={() => void handleAccept()}
            className="bg-[#4F46E5] hover:bg-[#4338CA] text-white text-xs font-semibold px-5 py-2.5 rounded-lg cursor-pointer"
          >
            Aceptar y depositar bono (${agreement.providerBondUsdc} USDC)
          </button>
        )}
        {agreement.status === "Funded" && agreement.role === "provider" && (
          <DeliverableForm submitting={busy} onSubmit={handleDeliverable} />
        )}
        {agreement.status === "Submitted" && agreement.role === "client" && (
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => void handleApprove()}
              className="bg-[#059669] hover:bg-[#047857] text-white text-xs font-semibold px-5 py-2.5 rounded-lg cursor-pointer"
            >
              Aprobar entrega y liberar fondos
            </button>
            <button
              type="button"
              onClick={() => void handleDispute()}
              className="border border-[#DC2626] text-[#DC2626] hover:bg-[#FEE2E2] text-xs font-semibold px-4 py-2.5 rounded-lg cursor-pointer"
            >
              Abrir disputa
            </button>
          </div>
        )}
        {agreement.status === "Completed" && !alreadyReviewed && (
          <ReviewForm submitting={busy} onSubmit={handleReview} />
        )}
        {agreement.status === "Completed" && alreadyReviewed && (
          <p className="text-sm text-[#059669] font-medium">
            Acuerdo completado y reseña publicada.
          </p>
        )}
        {agreement.status === "Disputed" && (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-[#DC2626]">
              Acuerdo en disputa: fondos congelados mientras se negocia en P2P o
              escala al jurado o integrador.
            </p>
            <Link
              href={`/disputes/${agreement.pda}`}
              className="bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-semibold px-4 py-2 rounded-lg"
            >
              Abrir zona de disputa →
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
