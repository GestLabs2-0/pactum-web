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

  return (
    <section
      id="como-funciona"
      className="bg-[#F6F8FA] border-b border-[#E3E8EE] py-20 md:py-28"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="max-w-2xl mb-10">
          <span className="font-mono text-[11px] font-semibold tracking-wider text-[#4F46E5] uppercase">
            Simulador de acuerdo
          </span>
          <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F172A] mt-2">
            Prueba cómo se mueve el dinero paso a paso.
          </h2>
          <p className="text-sm sm:text-base text-[#475569] mt-2">
            Ejemplo: un servicio de{" "}
            <strong className="text-[#0F172A]">1,000 USDC</strong> con un bono
            de garantía del proveedor de{" "}
            <strong className="text-[#0F172A]">100 USDC</strong>. Haz clic en
            cada acción para ver cómo protege Pactum a ambas partes.
          </p>
        </div>

        <div className="rounded-2xl bg-[#0F172A] text-white p-6 sm:p-8 border border-[#1E293B] shadow-[0_24px_60px_rgba(15,23,42,0.16)]">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#1E293B]">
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-6">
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
              <p className="text-xs text-[#94A3B8] mt-1">
                {stage === "offer"
                  ? "Listo para contratar la oferta."
                  : "Depositó $1,000 en escrow."}
              </p>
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
              <p className="text-xs text-[#CBD5E1] mt-1">
                {stage === "disputed"
                  ? "Fondos congelados hasta resolver la disputa."
                  : stage === "completed"
                    ? "Pago y bono liberados al proveedor."
                    : "Nadie puede retirar hasta aprobar la entrega."}
              </p>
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
              <p className="text-xs text-[#94A3B8] mt-1">
                {stage === "completed"
                  ? "Recibió $1,000 + $100 de bono y +1 reseña."
                  : stage === "accepted" || stage === "submitted"
                    ? "Aportó $100 de bono de garantía."
                    : "Esperando financiamiento del cliente."}
              </p>
            </div>
          </div>

          <div className="pt-5 border-t border-[#1E293B] flex flex-wrap gap-3">
            {stage === "offer" && (
              <button
                type="button"
                onClick={() => setStage("funded")}
                className="bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-semibold px-4 py-2.5 rounded-lg cursor-pointer"
              >
                1. Cliente financia acuerdo (-$1,000)
              </button>
            )}
            {stage === "funded" && (
              <button
                type="button"
                onClick={() => setStage("accepted")}
                className="bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-semibold px-4 py-2.5 rounded-lg cursor-pointer"
              >
                2. Proveedor acepta y deposita bono (-$100)
              </button>
            )}
            {stage === "accepted" && (
              <button
                type="button"
                onClick={() => setStage("submitted")}
                className="bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-semibold px-4 py-2.5 rounded-lg cursor-pointer"
              >
                3. Proveedor entrega el trabajo
              </button>
            )}
            {stage === "submitted" && (
              <>
                <button
                  type="button"
                  onClick={() => setStage("completed")}
                  className="bg-[#059669] hover:bg-[#047857] text-white text-sm font-semibold px-4 py-2.5 rounded-lg cursor-pointer"
                >
                  4a. Cliente aprueba y libera fondos
                </button>
                <button
                  type="button"
                  onClick={() => setStage("disputed")}
                  className="border border-[#F59E0B]/60 text-[#FCD34D] hover:bg-[#F59E0B]/10 text-sm font-semibold px-4 py-2.5 rounded-lg cursor-pointer"
                >
                  4b. Abrir disputa (P2P / Híbrida)
                </button>
              </>
            )}
            {(stage === "completed" || stage === "disputed") && (
              <span className="font-mono text-xs text-[#CBD5E1] py-2">
                {stage === "completed"
                  ? "Ciclo completado: ambas partes protegidas y reputación actualizada."
                  : "En disputa: primero negociación P2P; si no hay acuerdo, jurado o árbitro regulado."}
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
