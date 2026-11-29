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
      <section className="bg-[#F7FFF3] border border-[#331E36]/14 rounded-[20px] p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="landing-display text-xl font-medium text-[#331E36]">
              {dispute.offerTitle}
            </h2>
            <p className="font-mono text-xs text-[#331E36]/65 mt-1 break-all">
              Disputa PDA: {dispute.pda}
            </p>
          </div>
          <span className="font-mono text-xs font-medium text-[#331E36] bg-[#C2EFEB] border border-[#331E36]/15 px-3 py-1 rounded-full">
            {dispute.stage}
          </span>
        </div>

        <p className="text-sm text-[#331E36]/75 leading-relaxed">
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
                    ? "bg-[#41337A] border-[#41337A] text-[#ECFEE8] font-medium"
                    : "bg-[#ECFEE8] border-[#331E36]/15 text-[#331E36]/55"
                }`}
              >
                {stage.label}
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#331E36]/12">
          <div className="font-mono tnum text-xs text-[#331E36]">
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
                className="bg-[#331E36] hover:bg-[#41337A] text-[#ECFEE8] text-xs font-medium px-4 py-2 rounded-full cursor-pointer"
              >
                Aceptar acuerdo P2P
              </button>
              <button
                type="button"
                onClick={handleEscalate}
                className="border border-[#331E36]/30 text-[#331E36] hover:bg-[#C2EFEB] text-xs font-medium px-4 py-2 rounded-full cursor-pointer"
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
