"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

import type { DisputeModeCard } from "@/types/landing";

const DISPUTE_MODES: DisputeModeCard[] = [
  {
    mode: "Jurado Descentralizado",
    badge: "Inspirado en Kleros",
    title: "Pool de jurados con incentivos on-chain",
    description:
      "Jurados independientes seleccionados de forma verificable evalúan la evidencia entregada y votan la resolución del escrow.",
    bestFor:
      "Mercados abiertos y servicios digitales sin fricción regulatoria.",
    flowSteps: [
      "Disputa abierta",
      "Acuerdo P2P (24h)",
      "Sorteo de jurados",
      "Votación y liberación",
    ],
  },
  {
    mode: "Integrador",
    badge: "Respaldo comercial",
    title: "Integradores con responsabilidad directa",
    description:
      "Cuando un mercado exige cumplimiento normativo o respaldo empresarial, el integrador designado asume la resolución final de la disputa.",
    bestFor:
      "Logística, comercio regulado y contratos con respaldo empresarial.",
    flowSteps: [
      "Disputa abierta",
      "Acuerdo P2P (24h)",
      "Revisión del integrador",
      "Resolución auditable",
    ],
  },
  {
    mode: "Modelo Híbrido",
    badge: "Lo mejor de ambos mundos",
    title: "Acuerdo P2P, jurado y respaldo de integradores",
    description:
      "Las partes negocian primero en P2P; si escalan, el mercado combina revisión descentralizada con supervisión de los integradores.",
    bestFor:
      "Mercados que requieren escala abierta sin perder responsabilidad legal.",
    flowSteps: [
      "Negociación P2P",
      "Pool de jurados",
      "Respaldo del integrador",
      "Liquidación final",
    ],
  },
];

export function HybridDisputesSection() {
  const [selected, setSelected] = useState(2);
  const current = DISPUTE_MODES[selected];

  return (
    <section
      id="disputas"
      className="relative overflow-hidden bg-[#0F172A] text-white border-b border-[#1E293B] py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/3 h-80 w-96 rounded-full bg-[#4F46E5]/20 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7">
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-white">
              Disputas inspiradas en Kleros, con respaldo para mercados
              regulados.
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
            Un pool de jurados aporta neutralidad, pero en mercados muy
            regulados la falta de responsabilidad legal es un riesgo. Pactum
            combina jurados descentralizados con integradores.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 mb-8">
          {DISPUTE_MODES.map((item, idx) => {
            const active = idx === selected;
            return (
              <button
                key={item.mode}
                type="button"
                onClick={() => setSelected(idx)}
                className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                  active
                    ? "bg-[#4F46E5] border-[#6366F1] text-white shadow-[0_8px_24px_-6px_rgba(79,70,229,0.5)]"
                    : "bg-[#1E293B]/70 border-[#334155] text-[#CBD5E1] hover:border-[#64748B]"
                }`}
              >
                {item.mode}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.mode}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="rounded-2xl bg-[#1E293B]/70 border border-[#334155] p-7 sm:p-9 space-y-8"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 space-y-2.5">
                <span className="inline-block font-mono text-[11px] text-[#34D399]">
                  {current.badge}
                </span>
                <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                  {current.title}
                </h3>
                <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  {current.description}
                </p>
              </div>
              <div className="lg:col-span-5 lg:text-right text-xs font-mono text-[#94A3B8]">
                Ideal para: {current.bestFor}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-[#334155]">
              {current.flowSteps.map((step, idx) => (
                <div key={step} className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#34D399]" />
                    <span className="font-mono text-[11px] text-[#94A3B8]">
                      ETAPA 0{idx + 1}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-white">{step}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
