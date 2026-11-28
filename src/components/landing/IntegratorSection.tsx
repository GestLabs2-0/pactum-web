"use client";

import { motion } from "motion/react";
import Image from "next/image";

import type { IntegratorBenefit } from "@/types/landing";

const BENEFITS: IntegratorBenefit[] = [
  {
    label: "DIFUSIÓN DE OFERTAS",
    title: "Publicita ofertas y proveedores existentes",
    description:
      "Conecta tu propia interfaz o comunidad a mercados activos para acercar clientes a proveedores verificados.",
  },
  {
    label: "SIN CUSTODIA DE FONDOS",
    title: "Intermediación sin riesgo financiero",
    description:
      "El pago viaja directo a bóvedas PDA de Pactum, evitando que el integrador asuma custodia o bloqueos bancarios.",
  },
  {
    label: "ATRIBUCIÓN TRANSPARENTE",
    title: "Comisiones programables por acuerdo",
    description:
      "Cada trato originado por un integrador queda registrado on-chain para liquidar su incentivo automáticamente.",
  },
];

export function IntegratorSection() {
  return (
    <section
      id="integradores"
      className="bg-[#F6F8FA] border-b border-[#E3E8EE] py-20 md:py-28"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 order-2 lg:order-1"
          >
            <div className="overflow-hidden rounded-2xl border border-[#E3E8EE] bg-white shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
              <Image
                src="/images/integrator-network.jpg"
                alt="Red isométrica de integradores conectados al núcleo de escrow de Pactum"
                width={1024}
                height={1024}
                className="w-full h-72 sm:h-80 object-cover"
              />
              <div className="p-5 border-t border-[#E3E8EE] flex items-center justify-between gap-3">
                <span className="font-mono text-xs font-semibold text-[#0F172A]">
                  RED DE INTEGRADORES · INTERMEDIACIÓN ABIERTA
                </span>
                <span className="font-mono text-[11px] text-[#4F46E5] bg-[#EEF2FF] border border-[#C7D2FE] px-2.5 py-0.5 rounded-full">
                  FEE ON-CHAIN
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-6 order-1 lg:order-2 space-y-6"
          >
            <div>
              <span className="font-mono text-[11px] font-semibold tracking-wider text-[#4F46E5] uppercase">
                Modalidad de integrador
              </span>
              <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F172A] mt-2">
                Intermediación comercial sin construir escrow desde cero.
              </h2>
              <p className="text-sm sm:text-base text-[#475569] mt-3 leading-relaxed">
                Empresas y plataformas pueden operar como integradores para
                publicitar ofertas o proveedores y monetizar cada acuerdo
                cerrado.
              </p>
            </div>

            <div className="space-y-4">
              {BENEFITS.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-[#E3E8EE] bg-white p-5"
                >
                  <span className="font-mono text-[10px] font-semibold text-[#4F46E5] tracking-wider">
                    {item.label}
                  </span>
                  <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-[#0F172A] mt-1 mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
