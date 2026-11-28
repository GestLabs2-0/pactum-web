"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";

import type { ProtocolStep } from "@/types/landing";

const STEPS: ProtocolStep[] = [
  {
    step: "01",
    title: "Conecta tu cuenta con Privy",
    description:
      "Inicia sesión con correo, Google o wallet. Privy crea automáticamente una wallet Solana embebida lista para firmar sin extensiones.",
    routeLabel: "Privy Auth",
    previewBadge: "SESIÓN ACTIVA",
    previewTitle: "Wallet Solana embebida lista",
    previewDetail: "0x7F9c…3A21 · Gas y firma gestionados desde el navegador.",
    previewAmount: "0.00 SOL requeridos para iniciar",
  },
  {
    step: "02",
    title: "Crea o elige un mercado",
    description:
      "Explora mercados activos o lanza uno propio definiendo su modo de resolución de disputas y requisitos de verificación.",
    routeLabel: "/marketplaces",
    previewBadge: "MERCADO ACTIVO",
    previewTitle: "Logística & Servicios B2B",
    previewDetail: "Modo: Híbrido · KYC con Solana Attestation Service",
    previewAmount: "Fee jurado mín: 25 USDC",
  },
  {
    step: "03",
    title: "Registra tu rol e identidad",
    description:
      "Activa tu perfil de Proveedor o Cliente. Si el mercado exige KYC, la validación se emite con attestations de Didit o Sumsub.",
    routeLabel: "SAS · Cliente · Proveedor",
    previewBadge: "ATTESTATION VERIFICADO",
    previewTitle: "Rol Cliente + Proveedor habilitado",
    previewDetail: "Hash privado en SAS · Sin datos personales públicos",
    previewAmount: "Reputación: 5.0 ★ (portable)",
  },
  {
    step: "04",
    title: "Busca, financia y liquida",
    description:
      "Filtra ofertas disponibles, deposita el monto en escrow USDC y libera el pago al aprobar el entregable final.",
    routeLabel: "/agreements",
    previewBadge: "ESCROW PROTEGIDO",
    previewTitle: "Acuerdo #402 · En bóveda PDA",
    previewDetail: "Pending → Funded → Submitted → Completed",
    previewAmount: "1,250.00 USDC bloqueados",
  },
];

export function ProtocolExplanationSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = STEPS[activeIndex];

  return (
    <section
      id="como-funciona"
      className="relative overflow-hidden bg-[#F6F8FA] border-b border-[#E3E8EE] py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-80 w-80 rounded-full bg-[#4F46E5]/10 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative">
        <div className="max-w-2xl mb-12">
          <span className="font-mono text-[11px] font-semibold tracking-wider text-[#4F46E5] uppercase">
            Cómo usar Pactum
          </span>
          <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F172A] mt-2">
            Del mercado al acuerdo financiado, paso a paso.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-3">
            {STEPS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left relative rounded-xl p-5 border transition-colors cursor-pointer ${
                    isActive
                      ? "bg-white border-[#C7D2FE] shadow-[0_12px_32px_rgba(79,70,229,0.08)]"
                      : "bg-white/60 border-[#E3E8EE] hover:bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-mono text-xs font-semibold text-[#4F46E5]">
                      {item.step} · {item.title}
                    </span>
                    <span className="font-mono text-[11px] text-[#64748B]">
                      {item.routeLabel}
                    </span>
                  </div>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {item.description}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <div className="rounded-2xl bg-[#0F172A] text-white p-7 sm:p-8 border border-[#1E293B] shadow-[0_24px_60px_rgba(15,23,42,0.18)]">
              <div className="flex items-center justify-between gap-3 pb-5 border-b border-[#1E293B]">
                <span className="font-mono text-[11px] text-[#94A3B8]">
                  VISTA EN VIVO DEL PROTOCOLO
                </span>
                <span className="font-mono text-[11px] font-semibold text-[#34D399] bg-[#064E3B]/70 border border-[#065F46] px-2.5 py-0.5 rounded-full">
                  {current.previewBadge}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.step}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="py-6 space-y-4"
                >
                  <div className="font-mono text-xs text-[#818CF8]">
                    PASO {current.step} DE 04
                  </div>
                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                    {current.previewTitle}
                  </h3>
                  <p className="text-sm text-[#CBD5E1] leading-relaxed">
                    {current.previewDetail}
                  </p>
                  <div className="rounded-xl bg-[#1E293B]/90 border border-[#334155] p-4 flex items-center justify-between">
                    <span className="font-mono text-xs text-[#94A3B8]">
                      Estado / Monto
                    </span>
                    <span className="font-mono text-sm font-semibold text-white">
                      {current.previewAmount}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="pt-5 border-t border-[#1E293B] flex items-center justify-between">
                <div className="flex gap-1.5">
                  {STEPS.map((step, idx) => (
                    <button
                      key={step.step}
                      type="button"
                      aria-label={`Ir al paso ${step.step}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        idx === activeIndex
                          ? "w-7 bg-[#4F46E5]"
                          : "w-2 bg-[#334155]"
                      }`}
                    />
                  ))}
                </div>
                <Link
                  href="/marketplaces"
                  className="text-xs font-semibold text-[#818CF8] hover:text-white transition-colors"
                >
                  Probar en mercados →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
