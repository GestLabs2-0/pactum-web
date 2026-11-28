import Link from "next/link";

import type { ProtocolGuarantee } from "@/types/landing";

const GUARANTEES: ProtocolGuarantee[] = [
  {
    tag: "PACTUM-ESCROW",
    title: "Fondos resguardados en bóvedas PDA",
    description:
      "Cada acuerdo bloquea el pago en USDC y los bonos de garantía hasta aprobar el entregable.",
  },
  {
    tag: "PACTUM-CORE",
    title: "Roles y reputación portables",
    description:
      "Tu perfil de Cliente o Proveedor acumula historial verificable en cualquier mercado.",
  },
  {
    tag: "SOLANA ATTESTATION SERVICE",
    title: "Identidad privada con attestations",
    description:
      "Verificación compatible con Didit o Sumsub sin exponer datos personales on-chain.",
  },
  {
    tag: "PACTUM-DISPUTES",
    title: "Acuerdo P2P y modelo híbrido",
    description:
      "Negociación directa antes de escalar a jurados descentralizados o integradores del mercado.",
  },
];

export function ProtocolGuaranteesSection() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 md:px-10 space-y-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-[#E2E8F0] pt-10">
          {GUARANTEES.map((item) => (
            <div key={item.tag} className="space-y-2">
              <span className="font-mono text-[11px] font-semibold text-[#059669]">
                {item.tag}
              </span>
              <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-[#0F172A]">
                {item.title}
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-[#0F172A] text-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-[-0.02em]">
              Infraestructura modular lista para probar en vivo.
            </h2>
            <p className="text-sm sm:text-base text-[#CBD5E1] mt-2">
              Explora mercados existentes, registra tu rol y prueba el ciclo
              completo en Solana.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/marketplaces"
              className="bg-[#4F46E5] hover:bg-[#4338CA] text-white font-semibold px-6 py-3 text-sm rounded-lg transition-colors"
            >
              Ir a mercados →
            </Link>
            <Link
              href="/profile"
              className="border border-[#334155] hover:border-[#64748B] text-white font-medium px-6 py-3 text-sm rounded-lg transition-colors"
            >
              Configurar perfil
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
