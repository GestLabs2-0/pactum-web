"use client";

import { address, isAddress } from "@solana/kit";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import { DisputeChatPanel } from "@/components/disputes/DisputeChatPanel";
import { useEscalateDispute } from "@/hooks/contracts/useDisputeContracts";
import { useWalletContext } from "@/hooks/useWallet";
import { buildFallbackDispute, fetchDisputeByPda } from "@/lib/api/disputes";
import type {
  DisputeCase,
  DisputeStage,
  SendDisputeMessageInput,
} from "@/types/dispute";

const STAGES: { id: DisputeStage; label: string }[] = [
  { id: "P2P", label: "1. Negociación P2P" },
  { id: "JuryPool", label: "2. Jury Pool / Integrador" },
  { id: "Resolved", label: "3. Resolución final" },
];

export function DisputeDetailView({ pda }: { pda: string }) {
  const { isAuthenticated, getAccessToken } = useWalletContext();
  const { escalateDispute } = useEscalateDispute();
  const [dispute, setDispute] = useState<DisputeCase>(() =>
    buildFallbackDispute(pda),
  );

  useEffect(() => {
    void (async () => {
      const token = isAuthenticated ? await getAccessToken() : null;
      const loaded = await fetchDisputeByPda(pda, token);
      setDispute(loaded);
    })();
  }, [getAccessToken, isAuthenticated, pda]);

  const handleSendMessage = async (input: SendDisputeMessageInput) => {
    setDispute((prev) => ({
      ...prev,
      messages: [
        ...prev.messages,
        {
          id: `msg-${Date.now()}`,
          senderRole: "client",
          senderLabel: "Tú",
          content: input.content,
          timestamp: "Ahora",
          isProposal: input.isProposal,
        },
      ],
    }));
    toast.success(
      input.isProposal ? "Propuesta directa enviada." : "Mensaje enviado.",
    );
  };

  const handleEscalate = async () => {
    if (isAddress(dispute.pda)) {
      const res = await escalateDispute({ disputePda: address(dispute.pda) });
      if (!res.status) return;
    }
    setDispute((prev) => ({ ...prev, stage: "JuryPool" }));
    toast.info("Disputa escalada al Jury Pool / Integrador del mercado.");
  };

  const handleSettleP2P = () => {
    setDispute((prev) => ({ ...prev, stage: "Resolved" }));
    toast.success("Acuerdo P2P aceptado y escrow desbloqueado.");
  };

  return (
    <div className="space-y-6">
      <section className="bg-white border border-[#E3E8EE] rounded-2xl p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#0F172A]">
              {dispute.offerTitle}
            </h2>
            <p className="font-mono text-xs text-[#64748B] mt-1 break-all">
              Disputa PDA: {dispute.pda}
            </p>
          </div>
          <span className="font-mono text-xs font-semibold text-[#B45309] bg-[#FEF3C7] border border-[#FDE68A] px-3 py-1 rounded-full">
            {dispute.stage}
          </span>
        </div>

        <p className="text-sm text-[#475569] leading-relaxed">
          {dispute.reason}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {STAGES.map((stage) => {
            const active =
              STAGES.findIndex((s) => s.id === stage.id) <=
              STAGES.findIndex((s) => s.id === dispute.stage);
            return (
              <div
                key={stage.id}
                className={`rounded-xl border px-3.5 py-2.5 font-mono text-xs ${
                  active
                    ? "bg-[#EEF2FF] border-[#C7D2FE] text-[#4F46E5] font-semibold"
                    : "bg-[#F8FAFC] border-[#E2E8F0] text-[#94A3B8]"
                }`}
              >
                {stage.label}
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#F1F5F9]">
          <div className="font-mono text-xs text-[#0F172A]">
            Escrow bloqueado:{" "}
            <strong>
              ${dispute.lockedAmountUsdc + dispute.providerBondUsdc} USDC
            </strong>{" "}
            (${dispute.lockedAmountUsdc} pago + ${dispute.providerBondUsdc}{" "}
            bono)
          </div>

          {dispute.stage === "P2P" && (
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={handleSettleP2P}
                className="bg-[#059669] hover:bg-[#047857] text-white text-xs font-semibold px-4 py-2 rounded-lg cursor-pointer"
              >
                Aceptar acuerdo P2P
              </button>
              <button
                type="button"
                onClick={handleEscalate}
                className="border border-[#DC2626] text-[#DC2626] hover:bg-[#FEE2E2] text-xs font-semibold px-4 py-2 rounded-lg cursor-pointer"
              >
                Escalar a Jury Pool
              </button>
            </div>
          )}
        </div>
      </section>

      <DisputeChatPanel
        messages={dispute.messages}
        disabled={dispute.stage === "Resolved"}
        onSendMessage={handleSendMessage}
      />
    </div>
  );
}
