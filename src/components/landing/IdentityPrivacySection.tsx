"use client";

import { motion } from "motion/react";
import Image from "next/image";

import type { IdentityPrivacyPillar } from "@/types/landing";

const PILLARS: IdentityPrivacyPillar[] = [
  {
    eyebrow: "ATTESTATIONS EN SOLANA · DIDIT / SUMSUB",
    title: "Identidad verificada sin exponer datos personales",
    description:
      "Usamos Solana Attestation Service para emitir attestations compatibles con Didit o Sumsub. Los datos se hashean por completo y nunca quedan públicos.",
  },
  {
    eyebrow: "INCLUSIÓN SIN FRONTERAS",
    title: "Confianza donde la banca restringe y el trato falla",
    description:
      "En entornos con restricciones bancarias frecuentes y desconfianza entre desconocidos, Pactum aporta reglas claras y fondos resguardados.",
  },
  {
    eyebrow: "ERA AGÉNTICA",
    title: "Seguridad verificable frente a estafas en línea",
    description:
      "Cuando personas y agentes autónomos negocian en línea, la identidad privada verificable y el escrow resultan vitales para evitar fraudes.",
  },
];

export function IdentityPrivacySection() {
  return (
    <section
      id="privacidad"
      className="bg-white border-b border-[#E3E8EE] py-20 md:py-28"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-6 space-y-6"
          >
            <div>
              <span className="font-mono text-[11px] font-semibold tracking-wider text-[#4F46E5] uppercase">
                Privacidad, identidad y contexto real
              </span>
              <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F172A] mt-2">
                Privacidad criptográfica para la nueva era agéntica.
              </h2>
            </div>

            <div className="space-y-4">
              {PILLARS.map((pillar) => (
                <div
                  key={pillar.eyebrow}
                  className="rounded-xl border border-[#E3E8EE] bg-[#F6F8FA]/70 p-5"
                >
                  <span className="font-mono text-[10px] font-semibold text-[#4F46E5] tracking-wider">
                    {pillar.eyebrow}
                  </span>
                  <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-[#0F172A] mt-1 mb-1">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 space-y-4"
          >
            <div className="relative overflow-hidden rounded-2xl border border-[#E3E8EE] bg-[#F6F8FA] shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
              <Image
                src="/images/privacy-attestation.jpg"
                alt="Representación 3D de escudo criptográfico y verificación privada en Solana"
                width={1024}
                height={1024}
                className="w-full h-72 sm:h-80 object-cover"
              />
              <div className="p-5 bg-white/95 backdrop-blur border-t border-[#E3E8EE] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="font-mono text-[11px] text-[#059669] font-semibold">
                    SAS ATTESTATION · HASH VERIFICADO
                  </div>
                  <div className="font-mono text-xs text-[#475569] mt-0.5">
                    sha256: 9f4c82e1…b70a · Emisor: Didit / Sumsub
                  </div>
                </div>
                <span className="inline-flex items-center font-mono text-[11px] font-semibold text-[#0F172A] bg-[#F1F5F9] px-3 py-1 rounded-full">
                  0 datos públicos
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
