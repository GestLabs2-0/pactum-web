import type { IntegratorBenefit } from "@/types/landing";

const BENEFITS: IntegratorBenefit[] = [
  {
    label: "DIFUSIÓN DE OFERTAS",
    title: "Publicita ofertas y proveedores existentes",
    description:
      "Conecta tu propia interfaz, catálogo o comunidad a mercados activos para acercar clientes a proveedores verificados.",
  },
  {
    label: "SIN CUSTODIA DE FONDOS",
    title: "Intermediación sin riesgo financiero",
    description:
      "El dinero del acuerdo viaja directo a las bóvedas PDA de Pactum, evitando que el integrador asuma custodia o bloqueos bancarios.",
  },
  {
    label: "ATRIBUCIÓN TRANSPARENTE",
    title: "Comisiones programables por acuerdo",
    description:
      "Cada trato originado a través de un integrador queda registrado on-chain para distribuir su incentivo de forma automática al completarse.",
  },
];

export function IntegratorSection() {
  return (
    <section
      id="integradores"
      className="bg-white border-b border-[#E3E8EE] py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7">
            <span className="font-mono text-[11px] font-semibold tracking-wider text-[#4F46E5] uppercase">
              Modalidad de integrador
            </span>
            <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F172A] mt-2">
              Conviértete en intermediario comercial sin construir escrow desde
              cero.
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-[#475569] leading-relaxed">
            Empresas, marketplaces verticales y operadores comerciales pueden
            actuar como integradores para publicitar ofertas o proveedores y
            monetizar cada acuerdo cerrado sobre Pactum.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BENEFITS.map((item) => (
            <article
              key={item.label}
              className="border border-[#E3E8EE] rounded-xl p-6 bg-[#F6F8FA]/70"
            >
              <span className="inline-block font-mono text-[11px] font-semibold text-[#4F46E5] mb-3">
                {item.label}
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
