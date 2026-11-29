"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";

import { JuryStakePanel } from "@/components/disputes/JuryStakePanel";
import {
  useStakeJudge,
  useUnstakeJudge,
} from "@/hooks/contracts/useDisputeContracts";
import { useWalletContext } from "@/hooks/useWallet";
import { FALLBACK_DISPUTES_LIST, fetchDisputesList } from "@/lib/api/disputes";
import type {
  DecentralizedDisputeSummary,
  DisputeStage,
  JuryPoolStats,
  JuryVoteChoice,
} from "@/types/dispute";

export function DecentralizedDisputesBoard() {
  const { isAuthenticated, getAccessToken } = useWalletContext();
  const { stakeJudge } = useStakeJudge();
  const { unstakeJudge } = useUnstakeJudge();
  const [disputes, setDisputes] = useState<DecentralizedDisputeSummary[]>(
    FALLBACK_DISPUTES_LIST,
  );
  const [filter, setFilter] = useState<"all" | DisputeStage>("all");
  const [stats, setStats] = useState<JuryPoolStats>({
    isRegistered: false,
    stakedUsdc: 0,
    activeCases: 1,
    earnedFeesUsdc: 15,
  });

  useEffect(() => {
    void (async () => {
      const token = isAuthenticated ? await getAccessToken() : null;
      const items = await fetchDisputesList(token);
      setDisputes(items);
    })();
  }, [getAccessToken, isAuthenticated]);

  const filtered = useMemo(() => {
    if (filter === "all") return disputes;
    return disputes.filter((item) => item.stage === filter);
  }, [disputes, filter]);

  const handleToggleStake = async () => {
    const next = !stats.isRegistered;
    if (next) {
      const res = await stakeJudge({ amountUsdc: 200 });
      if (!res.status) return;
    } else {
      const res = await unstakeJudge({ amountUsdc: stats.stakedUsdc || 200 });
      if (!res.status) return;
    }
    setStats((prev) => ({
      ...prev,
      isRegistered: next,
      stakedUsdc: next ? 200 : 0,
    }));
  };

  const handleVote = (pda: string, choice: JuryVoteChoice) => {
    if (!stats.isRegistered) {
      toast.info("Deposita stake primero para votar como jurado.");
      return;
    }
    setDisputes((prev) =>
      prev.map((item) =>
        item.pda === pda
          ? {
              ...item,
              userVote: choice,
              votesClient:
                choice === "client" ? item.votesClient + 1 : item.votesClient,
              votesProvider:
                choice === "provider"
                  ? item.votesProvider + 1
                  : item.votesProvider,
            }
          : item,
      ),
    );
    toast.success(
      choice === "client"
        ? "Voto registrado a favor del Cliente."
        : "Voto registrado a favor del Proveedor.",
    );
  };

  return (
    <div className="space-y-8">
      <JuryStakePanel stats={stats} onToggleStake={handleToggleStake} />

      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: "all", label: "Todas" },
            { id: "JuryPool", label: "En Jury Pool" },
            { id: "P2P", label: "Negociación P2P" },
            { id: "Resolved", label: "Resueltas" },
          ] as const
        ).map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => setFilter(opt.id)}
            className={`px-4 py-2 rounded-full text-xs font-medium border cursor-pointer transition-colors ${
              filter === opt.id
                ? "bg-[#41337A] border-[#41337A] text-[#ECFEE8]"
                : "bg-[#F7FFF3] border-[#331E36]/15 text-[#331E36]/75 hover:text-[#331E36]"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item) => (
          <article
            key={item.pda}
            className="bg-white border border-[#E3E8EE] rounded-2xl p-6 flex flex-col justify-between gap-4"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#4F46E5]">
                  {item.marketplaceName}
                </span>
                <span className="font-mono text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#F1F5F9] text-[#0F172A]">
                  {item.stage}
                </span>
              </div>
              <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#0F172A]">
                {item.offerTitle}
              </h3>
              <div className="font-mono text-xs text-[#475569]">
                Escrow: ${item.lockedAmountUsdc} USDC · Jury fee: $
                {item.juryFeeUsdc} USDC
              </div>
              <div className="font-mono text-xs text-[#64748B]">
                Votos — Cliente: {item.votesClient} · Proveedor:{" "}
                {item.votesProvider}
              </div>
            </div>

            <div className="space-y-2.5 pt-4 border-t border-[#F1F5F9]">
              {item.stage === "JuryPool" && !item.userVote && (
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleVote(item.pda, "client")}
                    className="border border-[#CBD5E1] hover:border-[#4F46E5] text-[#0F172A] text-xs font-semibold py-2 rounded-lg cursor-pointer"
                  >
                    Votar Cliente
                  </button>
                  <button
                    type="button"
                    onClick={() => handleVote(item.pda, "provider")}
                    className="border border-[#CBD5E1] hover:border-[#4F46E5] text-[#0F172A] text-xs font-semibold py-2 rounded-lg cursor-pointer"
                  >
                    Votar Proveedor
                  </button>
                </div>
              )}
              {item.userVote && (
                <div className="font-mono text-[11px] text-[#059669] text-center">
                  Tu voto:{" "}
                  {item.userVote === "client" ? "Cliente ✓" : "Proveedor ✓"}
                </div>
              )}
              <Link
                href={`/disputes/${item.pda}`}
                className="block w-full text-center bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-semibold py-2.5 rounded-lg"
              >
                Ver evidencia y chat →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
