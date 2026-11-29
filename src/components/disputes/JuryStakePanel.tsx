"use client";

import type { JuryPoolStats } from "@/types/dispute";

interface JuryStakePanelProps {
  stats: JuryPoolStats;
  onToggleStake: () => void;
}

export function JuryStakePanel({ stats, onToggleStake }: JuryStakePanelProps) {
  return (
    <section className="bg-[#331E36] text-[#ECFEE8] rounded-[20px] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
      <div className="space-y-2">
        <span className="font-mono text-[11px] font-medium text-[#C2EFEB] uppercase">
          Pool de Jurados Descentralizado
        </span>
        <h2 className="landing-display text-xl sm:text-2xl font-medium">
          {stats.isRegistered
            ? "Tu perfil está activo para sorteos de disputas"
            : "Únete al pool bloqueando colateral en USDC"}
        </h2>
        <p className="text-sm text-[#ECFEE8]/75 max-w-xl">
          Evalúa evidencia de disputas escaladas, vota con imparcialidad y cobra
          el jury fee por cada resolución alineada.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-6 shrink-0">
        <div>
          <span className="block font-mono text-[10px] text-[#ECFEE8]/60">
            STAKE ACTIVO
          </span>
          <span className="font-mono tnum text-lg font-medium text-[#C2EFEB]">
            ${stats.stakedUsdc} USDC
          </span>
        </div>
        <div>
          <span className="block font-mono text-[10px] text-[#ECFEE8]/60">
            FEES GANADOS
          </span>
          <span className="font-mono tnum text-lg font-medium text-[#ECFEE8]">
            ${stats.earnedFeesUsdc} USDC
          </span>
        </div>
        <button
          type="button"
          onClick={onToggleStake}
          className="bg-[#ECFEE8] hover:bg-[#C2EFEB] text-[#331E36] text-xs font-medium px-5 py-2.5 rounded-full cursor-pointer transition-colors"
        >
          {stats.isRegistered ? "Retirar stake" : "Depositar $200 USDC"}
        </button>
      </div>
    </section>
  );
}
