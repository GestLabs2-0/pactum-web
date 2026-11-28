"use client";

import { motion } from "motion/react";

import type { VerticalExample } from "@/types/landing";

const VERTICALS: VerticalExample[] = [
  {
    tag: "ALOJAMIENTOS Y EQUIPOS",
    agreementType: "Agreement por reserva (DateRange)",
    title: "Rentas temporales y reservas por fechas",
    description:
      "Bloquea fechas de check-in y check-out con pago y depósito de garantía en escrow hasta completar la estadía.",
    exampleFlow: "Reserva por noches → Check-in → Liberación automática",
  },
  {
    tag: "LOGÍSTICA Y CARGA",
    agreementType: "Agreement por entrega (Fixed)",
    title: "Fletes y transporte verificado",
    description:
      "Asegura el pago del traslado antes de salir y respalda el cumplimiento con bono del transportista y árbitro regulado.",
    exampleFlow: "Escrow previo → Entrega en destino → Pago en USDC",
  },
  {
    tag: "SERVICIOS DIGITALES",
    agreementType: "Agreement por hito (Fixed)",
    title: "Desarrollo, diseño y auditorías",
    description:
      "Contrata talento global sin fricción bancaria, vinculando cada pago a entregables con hash verificable.",
    exampleFlow: "Oferta → Entregable registrado → Aprobación y reseña",
  },
  {
    tag: "ERA AGÉNTICA",
    agreementType: "Agreements programables",
    title: "Comercio entre personas y agentes",
    description:
      "Permite que operadores o agentes autónomos cierren tratos con identidad privada SAS y cero custodia discrecional.",
    exampleFlow: "Identidad SAS → Escrow PDA → Liquidación sin estafas",
  },
];

export function VerticalsSection() {
  return (
    <section
      id="verticales"
      className="bg-white border-b border-[#E3E8EE] py-20 md:py-28"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7">
            <span className="font-mono text-[11px] font-semibold tracking-wider text-[#4F46E5] uppercase">
              Verticales y modalidades
            </span>
            <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F172A] mt-2">
              Un protocolo adaptable a múltiples industrias.
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-[#475569] leading-relaxed">
            Desde acuerdos por entregable único hasta{" "}
            <strong className="text-[#0F172A]">agreements por reserva</strong>{" "}
            basados en rangos de fechas para rentas, espacios o equipos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {VERTICALS.map((item, idx) => (
            <motion.article
              key={item.tag}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="rounded-2xl border border-[#E3E8EE] bg-[#F6F8FA]/70 p-6 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-[10px] font-semibold text-[#4F46E5] bg-[#EEF2FF] border border-[#C7D2FE] px-2 py-0.5 rounded">
                    {item.tag}
                  </span>
                  <span className="font-mono text-[11px] text-[#059669] font-semibold">
                    {item.agreementType}
                  </span>
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#0F172A] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {item.description}
                </p>
              </div>
              <div className="pt-3 border-t border-[#E2E8F0] font-mono text-xs text-[#334155]">
                {item.exampleFlow}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
