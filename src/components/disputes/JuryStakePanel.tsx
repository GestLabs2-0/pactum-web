"use client";

import type { JuryPoolStats } from "@/types/dispute";

interface JuryStakePanelProps {
  stats: JuryPoolStats;
  onToggleStake: () => void;
}

export function JuryStakePanel({ stats, onToggleStake }: JuryStakePanelProps) {
  return (
    <section className="bg-[#0F172A] text-white rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
      <div className="space-y-2">
        <span className="font-mono text-[11px] font-semibold text-[#818CF8] uppercase">
          Pool de Jurados Descentralizado
        </span>
        <h2 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold">
          {stats.isRegistered
            ? "Tu perfil está activo para sorteos de disputas"
            : "Únete al pool bloqueando colateral en USDC"}
        </h2>
        <p className="text-sm text-[#CBD5E1] max-w-xl">
          Evalúa evidencia de disputas escaladas, vota con imparcialidad y cobra
          el jury fee por cada resolución alineada.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-6 shrink-0">
        <div>
          <span className="block font-mono text-[10px] text-[#94A3B8]">
            STAKE ACTIVO
          </span>
          <span className="font-mono text-lg font-bold text-[#34D399]">
            ${stats.stakedUsdc} USDC
          </span>
        </div>
        <div>
          <span className="block font-mono text-[10px] text-[#94A3B8]">
            FEES GANADOS
          </span>
          <span className="font-mono text-lg font-bold text-white">
            ${stats.earnedFeesUsdc} USDC
          </span>
        </div>
        <button
          type="button"
          onClick={onToggleStake}
          className="bg-[#4F46E5] hover:bg-[#4338CA] text-white text-xs font-semibold px-4 py-2.5 rounded-lg cursor-pointer transition-colors"
        >
          {stats.isRegistered ? "Retirar stake" : "Depositar $200 USDC"}
        </button>
      </div>
    </section>
  );
}
