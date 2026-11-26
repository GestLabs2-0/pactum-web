import type { ProtocolPillar } from "@/types/freight";

const PILLARS: ProtocolPillar[] = [
  {
    label: "CUSTODIA AISLADA",
    title: "Escrow 100 % en USDC sobre Solana",
    description:
      "Cada flete bloquea su monto y su fianza opcional en una bóveda independiente por contrato, sin mezclar fondos ni depender de intermediarios.",
  },
  {
    label: "REPUTACIÓN PORTABLE",
    title: "Tu historial te pertenece en toda la red",
    description:
      "Gandoleros y empresas acumulan métricas verificables por rol en Pactum Core; la confianza ganada no queda atrapada en una sola plataforma.",
  },
  {
    label: "RESOLUCIÓN P2P-FIRST",
    title: "Acuerdo directo antes de arbitraje",
    description:
      "Ante cualquier novedad en ruta se abre primero una ventana bilateral de 24 horas sin costo antes de escalar a un árbitro especializado.",
  },
];

export function AboutProtocolSection() {
  return (
    <section
      id="nosotros"
      className="bg-[#0F3D2E] text-[#F7F6F2] border-t border-[#1C5743] py-20 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-14">
          <div className="lg:col-span-7">
            <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Infraestructura abierta para el transporte de carga pesado.
            </h2>
            <p className="text-[#D4E2DC] text-base md:text-lg max-w-[58ch]">
              Pactum Carga opera sobre el protocolo comercial Pactum: reglas
              públicas en cadena, identidad verificada sin exponer datos
              privados y liquidación transparente en USDC para el mercado
              venezolano.
            </p>
          </div>
          <div className="lg:col-span-5 lg:text-right font-mono text-xs text-[#E5C97B] tracking-wider uppercase">
            5 PROGRAMAS ANCHOR · CERO CUSTODIA DISCRECIONAL
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PILLARS.map((pillar) => (
            <article
              key={pillar.title}
              className="bg-[#144B39] border border-[#246650] p-7 flex flex-col justify-between"
            >
              <div>
                <div className="font-mono text-[11px] tracking-widest text-[#E5C97B] mb-3">
                  {pillar.label}
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-white mb-3">
                  {pillar.title}
                </h3>
                <p className="text-[#D4E2DC] text-sm leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
