import Link from "next/link";

import type { ProtocolGuarantee } from "@/types/landing";

const GUARANTEES: ProtocolGuarantee[] = [
  {
    tag: "PACTUM-ESCROW",
    title: "Fondos resguardados en bóvedas PDA",
    description:
      "Cada acuerdo bloquea el pago en USDC y los bonos de garantía hasta que el cliente aprueba el entregable.",
  },
  {
    tag: "PACTUM-CORE",
    title: "Roles y reputación portables",
    description:
      "Tu perfil de Cliente o Proveedor acumula historial verificable por cada acuerdo completado dentro de cualquier mercado.",
  },
  {
    tag: "SOLANA ATTESTATION SERVICE",
    title: "Emisión de identidad con attestations",
    description:
      "Los mercados con requisitos de verificación validan identidad mediante attestations de Solana Attestation Service (SAS), sin exponer datos personales on-chain.",
  },
  {
    tag: "PACTUM-DISPUTES",
    title: "Acuerdo P2P y modelo híbrido",
    description:
      "Si surge un inconveniente, ambas partes negocian en P2P antes de escalar al pool de jurados o a un árbitro regulado.",
  },
];

export function ProtocolGuaranteesSection() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          <div className="lg:col-span-7">
            <span className="font-mono text-[11px] font-semibold tracking-wider text-[#4F46E5] uppercase">
              Garantías del protocolo
            </span>
            <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] mt-2">
              Infraestructura modular lista para probar en vivo.
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
            <Link
              href="/marketplaces"
              className="bg-[#0F172A] hover:bg-[#1E293B] text-white font-semibold px-5 py-2.5 text-sm rounded-md transition-colors"
            >
              Ir a mercados →
            </Link>
            <Link
              href="/profile"
              className="border border-[#CBD5E1] hover:border-[#94A3B8] text-[#0F172A] font-medium px-5 py-2.5 text-sm rounded-md transition-colors"
            >
              Configurar perfil
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {GUARANTEES.map((item) => (
            <article
              key={item.tag}
              className="border border-[#E3E8EE] rounded-xl p-6 bg-[#F6F8FA]/60"
            >
              <span className="inline-block font-mono text-[11px] font-semibold text-[#059669] bg-[#ECFDF5] border border-[#A7F3D0] px-2 py-0.5 rounded mb-3">
                {item.tag}
              </span>
              <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#0F172A] mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
