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
  },
  {
    mode: "ÁRBITRO REGULADO",
    badge: "Responsabilidad legal",
    title: "Empresas y entidades auditables",
    description:
      "Cuando un mercado exige cumplimiento normativo o respaldo jurídico, una entidad regulada designada asume la decisión final.",
    bestFor:
      "Logística, comercio regulado y contratos con respaldo empresarial.",
  },
  {
    mode: "MODELO HÍBRIDO",
    badge: "Lo mejor de ambos mundos",
    title: "Acuerdo P2P, jurado y respaldo institucional",
    description:
      "Las partes negocian primero en P2P; si escalan, el mercado combina revisión descentralizada con supervisión de una empresa regulada.",
    bestFor:
      "Mercados que requieren escala abierta sin perder responsabilidad legal.",
  },
];

export function HybridDisputesSection() {
  return (
    <section
      id="disputas"
      className="bg-[#0F172A] text-white border-b border-[#1E293B] py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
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
            Un pool de jurados descentralizado aporta neutralidad, pero en
            mercados muy regulados la falta de responsabilidad legal es un
            riesgo. Pactum permite configurar un modelo híbrido respaldado por
            empresas reguladas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {DISPUTE_MODES.map((item) => (
            <article
              key={item.mode}
              className="bg-[#1E293B]/80 border border-[#334155] rounded-xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono text-[11px] font-semibold text-[#818CF8]">
                    {item.mode}
                  </span>
                  <span className="font-mono text-[10px] text-[#34D399] bg-[#064E3B]/60 border border-[#065F46] px-2 py-0.5 rounded">
                    {item.badge}
                  </span>
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#CBD5E1] leading-relaxed mb-5">
                  {item.description}
                </p>
              </div>
              <div className="pt-4 border-t border-[#334155] text-xs text-[#94A3B8]">
                <span className="font-mono text-[#E2E8F0]">Ideal para: </span>
                {item.bestFor}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
