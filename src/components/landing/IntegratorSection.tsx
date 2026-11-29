import Image from "next/image";

import type { IntegratorBenefit } from "@/types/landing";

const BENEFITS: IntegratorBenefit[] = [
  {
    label: "Difusión de ofertas",
    title: "Publicita ofertas y proveedores existentes",
    description:
      "Conecta tu propia interfaz o comunidad a mercados activos para acercar clientes a proveedores verificados.",
  },
  {
    label: "Sin custodia de fondos",
    title: "Intermediación sin riesgo financiero",
    description:
      "El pago viaja directo a bóvedas PDA de Pactum, evitando que el integrador asuma custodia o bloqueos bancarios.",
  },
  {
    label: "Atribución transparente",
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
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="overflow-hidden rounded-2xl border border-[#E3E8EE] bg-white shadow-[0_24px_48px_-12px_rgba(15,23,42,0.12)]">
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
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 space-y-8">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#0F172A]">
                Intermediación comercial sin construir escrow desde cero.
              </h2>
              <p className="text-base text-[#475569] mt-3 leading-relaxed">
                Empresas y plataformas pueden operar como integradores para
                publicitar ofertas o proveedores y monetizar cada acuerdo
                cerrado.
              </p>
            </div>

            <div className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
              {BENEFITS.map((item) => (
                <div key={item.label} className="py-5">
                  <div className="text-xs font-semibold text-[#4F46E5] mb-1">
                    {item.label}
                  </div>
                  <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-[#0F172A] mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
