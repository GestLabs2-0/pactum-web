"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

import { ROLE_FLOWS } from "@/data/protocolFlows";
import type { RolePerspective } from "@/types/landing";

export function ProtocolExplanationSection() {
  const [role, setRole] = useState<RolePerspective>("provider");
  const [phaseIdx, setPhaseIdx] = useState(0);

  const flow = ROLE_FLOWS.find((item) => item.id === role) ?? ROLE_FLOWS[0];
  const current = flow.phases[phaseIdx] ?? flow.phases[0];
  const isLast = phaseIdx >= flow.phases.length - 1;

  const handleRoleChange = (nextRole: RolePerspective) => {
    setRole(nextRole);
    setPhaseIdx(0);
  };

  return (
    <section
      id="como-funciona"
      className="bg-[#F6F8FA] border-b border-[#E3E8EE] py-20 md:py-28"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] font-semibold tracking-wider text-[#4F46E5] uppercase">
              Cómo funciona según tu rol
            </span>
            <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F172A] mt-2">
              Elige tu perspectiva en el protocolo.
            </h2>
            <p className="text-sm sm:text-base text-[#475569] mt-2">
              {flow.headline}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Perspectiva de rol en Pactum"
            className="inline-flex flex-wrap gap-2 bg-white border border-[#E3E8EE] p-1.5 rounded-xl"
          >
            {ROLE_FLOWS.map((item) => {
              const active = item.id === role;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleRoleChange(item.id)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    active
                      ? "bg-[#4F46E5] text-white"
                      : "text-[#475569] hover:text-[#0F172A]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-3">
            {flow.phases.map((phase, idx) => {
              const active = idx === phaseIdx;
              const completed = idx < phaseIdx;
              return (
                <button
                  key={`${flow.id}-${phase.step}`}
                  type="button"
                  onClick={() => setPhaseIdx(idx)}
                  className={`w-full text-left rounded-xl p-5 border transition-all cursor-pointer ${
                    active
                      ? "bg-white border-[#4F46E5] shadow-[0_12px_32px_rgba(79,70,229,0.09)]"
                      : "bg-white/70 border-[#E3E8EE] hover:bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono text-xs font-semibold text-[#4F46E5]">
                      {phase.step} · {phase.title}
                    </span>
                    {active && (
                      <span className="font-mono text-[10px] font-semibold text-[#F59E0B] bg-[#FEF3C7] px-2 py-0.5 rounded">
                        Paso activo
                      </span>
                    )}
                    {completed && (
                      <span className="font-mono text-[10px] font-semibold text-[#059669]">
                        Completado
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {phase.actionSummary}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <div className="rounded-2xl bg-[#0F172A] text-white p-7 sm:p-8 border border-[#1E293B] shadow-[0_24px_60px_rgba(15,23,42,0.16)]">
              <div className="flex items-center justify-between pb-5 border-b border-[#1E293B]">
                <span className="font-mono text-[11px] text-[#94A3B8]">
                  PERSPECTIVA · {flow.label.toUpperCase()}
                </span>
                <span className="font-mono text-[11px] text-[#34D399]">
                  FASE {current.step} / 04
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`${flow.id}-${current.step}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18 }}
                  className="py-6 space-y-4"
                >
                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                    {current.title}
                  </h3>
                  <p className="text-sm text-[#CBD5E1] leading-relaxed">
                    {current.onchainEffect}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <div className="rounded-xl bg-[#1E293B]/80 border border-[#334155] p-4">
                      <div className="font-mono text-[10px] text-[#94A3B8]">
                        ESTADO DE BÓVEDA / ESCROW
                      </div>
                      <div className="text-xs font-medium text-white mt-1">
                        {current.vaultState}
                      </div>
                    </div>
                    <div className="rounded-xl bg-[#1E293B]/80 border border-[#334155] p-4">
                      <div className="font-mono text-[10px] text-[#94A3B8]">
                        ACCIÓN EN EL PROTOCOLO
                      </div>
                      <div className="font-mono text-xs text-[#818CF8] mt-1">
                        {current.actorAction}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="pt-5 border-t border-[#1E293B] flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-xs text-[#FCD34D]">
                  {isLast ? "Ciclo completo del rol" : "Siguiente paso →"}
                </span>
                <button
                  type="button"
                  onClick={() => setPhaseIdx(isLast ? 0 : phaseIdx + 1)}
                  className="bg-[#4F46E5] hover:bg-[#4338CA] text-white text-xs sm:text-sm font-semibold px-4 py-2 rounded-lg transition-colors cursor-pointer"
                >
                  {isLast
                    ? "Volver al paso 01"
                    : `Avanzar a fase ${flow.phases[phaseIdx + 1].step}`}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
