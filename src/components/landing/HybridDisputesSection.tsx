"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

import type { DisputeModeCard } from "@/types/landing";

const DISPUTE_MODES: DisputeModeCard[] = [
  {
    mode: "JURADO DESCENTRALIZADO",
    badge: "Inspirado en Kleros",
    title: "Pool de jurados con incentivos on-chain",
    description:
      "Jurados independientes seleccionados de forma verificable evalúan la evidencia entregada y votan la resolución del escrow.",
    bestFor:
      "Mercados abiertos y servicios digitales sin fricción regulatoria.",
    flowSteps: [
      "1. Disputa abierta",
      "2. Acuerdo P2P (24h)",
      "3. Sorteo de jurados",
      "4. Votación y liberación",
    ],
  },
  {
    mode: "ÁRBITRO REGULADO",
    badge: "Responsabilidad legal",
    title: "Empresas y entidades auditables",
    description:
      "Cuando un mercado exige cumplimiento normativo o respaldo jurídico, una entidad regulada designada asume la decisión final.",
    bestFor:
      "Logística, comercio regulado y contratos con respaldo empresarial.",
    flowSteps: [
      "1. Disputa abierta",
      "2. Acuerdo P2P (24h)",
      "3. Revisión por entidad",
      "4. Resolución auditable",
    ],
  },
  {
    mode: "MODELO HÍBRIDO",
    badge: "Lo mejor de ambos mundos",
    title: "Acuerdo P2P, jurado y respaldo institucional",
    description:
      "Las partes negocian primero en P2P; si escalan, el mercado combina revisión descentralizada con supervisión de una empresa regulada.",
    bestFor:
      "Mercados que requieren escala abierta sin perder responsabilidad legal.",
    flowSteps: [
      "1. Negociación P2P",
      "2. Pool de jurados",
      "3. Respaldo empresa regulada",
      "4. Liquidación final",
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
            <span className="font-mono text-[11px] font-semibold tracking-wider text-[#818CF8] uppercase">
              Sistema de disputas híbrido
            </span>
            <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white mt-2">
              Inspirado en Kleros, diseñado para mercados con responsabilidad
              real.
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
            Un pool de jurados aporta neutralidad, pero en mercados muy
            regulados la falta de responsabilidad legal es un riesgo. Pactum
            combina jurados descentralizados con empresas reguladas.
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
                className={`px-4 py-2.5 rounded-lg font-mono text-xs font-semibold transition-all cursor-pointer border ${
                  active
                    ? "bg-[#4F46E5] border-[#6366F1] text-white shadow-[0_8px_24px_rgba(79,70,229,0.35)]"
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
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="rounded-2xl bg-[#1E293B]/75 border border-[#334155] p-7 sm:p-9"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-3">
                <span className="inline-block font-mono text-[11px] text-[#34D399] bg-[#064E3B]/70 border border-[#065F46] px-2.5 py-0.5 rounded">
                  {current.badge}
                </span>
                <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                  {current.title}
                </h3>
                <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  {current.description}
                </p>
                <p className="text-xs font-mono text-[#94A3B8] pt-2">
                  Ideal para: {current.bestFor}
                </p>
              </div>

              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {current.flowSteps.map((step) => (
                  <div
                    key={step}
                    className="rounded-xl bg-[#0F172A]/80 border border-[#334155] px-4 py-3.5 font-mono text-xs text-[#E2E8F0]"
                  >
                    {step}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
