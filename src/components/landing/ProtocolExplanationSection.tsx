"use client";

import { motion } from "motion/react";
import { useState } from "react";

type SimStage =
  | "offer"
  | "funded"
  | "accepted"
  | "submitted"
  | "completed"
  | "disputed";

const STAGE_LABEL: Record<SimStage, string> = {
  offer: "1. Oferta publicada",
  funded: "2. Financiado por Cliente",
  accepted: "3. Aceptado con bono del Proveedor",
  submitted: "4. Entregable enviado",
  completed: "5. Completado y liquidado",
  disputed: "Disputa abierta (P2P / Híbrida)",
};

const STEP_LOG: {
  id: SimStage;
  title: string;
  concept: string;
  example: string;
}[] = [
  {
    id: "offer",
    title: "Publicación de oferta",
    concept:
      "Un proveedor define el alcance, el precio base y el bono de garantía que respalda su cumplimiento dentro de un mercado.",
    example:
      "Ejemplo: servicio por $1,000 USDC con bono requerido de $100 USDC.",
  },
  {
    id: "funded",
    title: "Financiamiento en bóveda PDA",
    concept:
      "El cliente deposita el pago en un escrow on-chain que ninguna de las partes puede retirar unilateralmente.",
    example: "Ejemplo: el cliente aparta $1,000 USDC en la bóveda del acuerdo.",
  },
  {
    id: "accepted",
    title: "Aceptación con bono de garantía",
    concept:
      "El proveedor bloquea su propio bono para comprometerse con la entrega; así ambas partes tienen incentivos alineados.",
    example:
      "Ejemplo: el proveedor deposita $100 USDC; la bóveda resguarda $1,100 USDC.",
  },
  {
    id: "submitted",
    title: "Entrega verificable",
    concept:
      "El proveedor registra la evidencia o hash del entregable on-chain y abre la ventana de revisión para el cliente.",
    example:
      "Ejemplo: entregable enviado; el cliente puede aprobar o disputar.",
  },
  {
    id: "completed",
    title: "Aprobación, pago y reputación",
    concept:
      "Al aprobarse la entrega, el contrato libera el pago más el bono al proveedor y actualiza su historial portable.",
    example:
      "Ejemplo: el proveedor recibe $1,100 USDC y suma una reseña verificada.",
  },
  {
    id: "disputed",
    title: "Resolución P2P o híbrida",
    concept:
      "Los fondos permanecen congelados mientras las partes negocian en P2P; si no hay acuerdo, decide un jurado o árbitro regulado.",
    example:
      "Ejemplo: los $1,100 USDC quedan protegidos hasta emitir resolución.",
  },
];

const VISIBLE_ORDER: Record<SimStage, SimStage[]> = {
  offer: ["offer"],
  funded: ["offer", "funded"],
  accepted: ["offer", "funded", "accepted"],
  submitted: ["offer", "funded", "accepted", "submitted"],
  completed: ["offer", "funded", "accepted", "submitted", "completed"],
  disputed: ["offer", "funded", "accepted", "submitted", "disputed"],
};

export function ProtocolExplanationSection() {
  const [stage, setStage] = useState<SimStage>("offer");

  const clientBalance = stage === "offer" ? 1500 : 500;
  const escrowBalance =
    stage === "offer"
      ? 0
      : stage === "funded"
        ? 1000
        : stage === "completed"
          ? 0
          : 1100;
  const providerBalance =
    stage === "offer" || stage === "funded"
      ? 200
      : stage === "completed"
        ? 1200
        : 100;

  const visibleLogs = STEP_LOG.filter((entry) =>
    VISIBLE_ORDER[stage].includes(entry.id),
  );

  return (
    <section
      id="como-funciona"
      className="bg-[#F6F8FA] border-b border-[#E3E8EE] py-20 md:py-28"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="max-w-2xl mb-10">
          <span className="font-mono text-[11px] font-semibold tracking-wider text-[#4F46E5] uppercase">
            Cómo funciona · Simulador de acuerdo
          </span>
          <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F172A] mt-2">
            Entiende cada fase del protocolo mientras ves moverse el dinero.
          </h2>
        </div>

        <div className="rounded-2xl bg-[#0F172A] text-white p-6 sm:p-8 border border-[#1E293B] shadow-[0_24px_60px_rgba(15,23,42,0.16)] space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#1E293B]">
            <div>
              <span className="font-mono text-[11px] text-[#94A3B8]">
                ESTADO ACTUAL DEL ACUERDO
              </span>
              <div className="font-[family-name:var(--font-display)] text-lg font-bold text-white mt-0.5">
                {STAGE_LABEL[stage]}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setStage("offer")}
              className="font-mono text-xs text-[#CBD5E1] hover:text-white border border-[#334155] px-3 py-1.5 rounded-lg cursor-pointer"
            >
              Reiniciar simulación
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-xl bg-[#1E293B]/80 border border-[#334155] p-5">
              <div className="font-mono text-[11px] text-[#94A3B8]">
                CLIENTE
              </div>
              <motion.div
                key={`client-${clientBalance}`}
                initial={{ scale: 0.96, opacity: 0.6 }}
                animate={{ scale: 1, opacity: 1 }}
                className="font-mono text-2xl font-bold text-white mt-1"
              >
                ${clientBalance.toLocaleString()} USDC
              </motion.div>
            </div>
            <div className="rounded-xl bg-[#4F46E5]/15 border border-[#6366F1]/60 p-5">
              <div className="font-mono text-[11px] text-[#A5B4FC]">
                BÓVEDA ESCROW (ON-CHAIN)
              </div>
              <motion.div
                key={`escrow-${escrowBalance}`}
                initial={{ scale: 0.96, opacity: 0.6 }}
                animate={{ scale: 1, opacity: 1 }}
                className="font-mono text-2xl font-bold text-[#34D399] mt-1"
              >
                ${escrowBalance.toLocaleString()} USDC
              </motion.div>
            </div>
            <div className="rounded-xl bg-[#1E293B]/80 border border-[#334155] p-5">
              <div className="font-mono text-[11px] text-[#94A3B8]">
                PROVEEDOR
              </div>
              <motion.div
                key={`provider-${providerBalance}`}
                initial={{ scale: 0.96, opacity: 0.6 }}
                animate={{ scale: 1, opacity: 1 }}
                className="font-mono text-2xl font-bold text-white mt-1"
              >
                ${providerBalance.toLocaleString()} USDC
              </motion.div>
            </div>
          </div>

          <div className="rounded-xl bg-[#1E293B]/50 border border-[#334155] p-4 space-y-3">
            <div className="font-mono text-[11px] text-[#94A3B8] uppercase">
              Qué hace el protocolo en cada paso
            </div>
            {visibleLogs.map((entry, idx) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-sm border-b border-[#334155]/60 last:border-b-0 pb-2.5 last:pb-0"
              >
                <div className="flex items-center gap-2 font-semibold text-white">
                  <span className="font-mono text-xs text-[#34D399]">
                    0{idx + 1}.
                  </span>
                  <span>{entry.title}</span>
                </div>
                <p className="text-[#CBD5E1] mt-0.5 leading-relaxed">
                  {entry.concept}
                </p>
                <p className="font-mono text-xs text-[#94A3B8] mt-1">
                  {entry.example}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="pt-4 border-t border-[#1E293B] flex flex-wrap items-center gap-3">
            {stage !== "completed" && stage !== "disputed" && (
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#FCD34D] bg-[#F59E0B]/15 border border-[#F59E0B]/40 px-2.5 py-1 rounded">
                Siguiente paso →
              </span>
            )}
            {stage === "offer" && (
              <button
                type="button"
                onClick={() => setStage("funded")}
                className="bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-semibold px-4 py-2.5 rounded-lg cursor-pointer"
              >
                Cliente financia acuerdo (-$1,000)
              </button>
            )}
            {stage === "funded" && (
              <button
                type="button"
                onClick={() => setStage("accepted")}
                className="bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-semibold px-4 py-2.5 rounded-lg cursor-pointer"
              >
                Proveedor acepta y deposita bono (-$100)
              </button>
            )}
            {stage === "accepted" && (
              <button
                type="button"
                onClick={() => setStage("submitted")}
                className="bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-semibold px-4 py-2.5 rounded-lg cursor-pointer"
              >
                Proveedor entrega el trabajo
              </button>
            )}
            {stage === "submitted" && (
              <>
                <button
                  type="button"
                  onClick={() => setStage("completed")}
                  className="bg-[#059669] hover:bg-[#047857] text-white text-sm font-semibold px-4 py-2.5 rounded-lg cursor-pointer"
                >
                  Cliente aprueba y libera fondos
                </button>
                <button
                  type="button"
                  onClick={() => setStage("disputed")}
                  className="border border-[#F59E0B]/60 text-[#FCD34D] hover:bg-[#F59E0B]/10 text-sm font-semibold px-4 py-2.5 rounded-lg cursor-pointer"
                >
                  Abrir disputa (P2P / Híbrida)
                </button>
              </>
            )}
            {(stage === "completed" || stage === "disputed") && (
              <span className="font-mono text-xs text-[#34D399]">
                Simulación finalizada · Pulsa “Reiniciar simulación” para probar
                otra ruta.
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
