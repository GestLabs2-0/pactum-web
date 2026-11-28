import type { VerticalExample } from "@/types/landing";

const SECONDARY_VERTICALS: VerticalExample[] = [
  {
    tag: "Logística y carga",
    agreementType: "Fixed · 1 milestone",
    title: "Fletes y transporte verificado",
    description:
      "Asegura el pago del traslado antes de salir y respalda el cumplimiento con bono del transportista y árbitro regulado.",
    exampleFlow: "Escrow previo → Entrega en destino → Pago en USDC",
  },
  {
    tag: "Servicios digitales",
    agreementType: "Fixed · Hito verificable",
    title: "Desarrollo, diseño y auditorías",
    description:
      "Contrata talento global sin fricción bancaria, vinculando cada liberación a entregables con hash verificable.",
    exampleFlow: "Oferta → Entregable registrado → Aprobación y reseña",
  },
  {
    tag: "Era agéntica",
    agreementType: "Agreements programables",
    title: "Comercio entre personas y agentes",
    description:
      "Operadores o agentes autónomos cierran tratos con identidad privada SAS y cero custodia discrecional.",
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
        <div className="max-w-2xl mb-14">
          <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#0F172A]">
            Un protocolo adaptable a múltiples industrias.
          </h2>
          <p className="text-base text-[#475569] mt-3 leading-relaxed">
            Desde acuerdos por entregable único hasta{" "}
            <strong className="text-[#0F172A]">agreements por reserva</strong>{" "}
            basados en rangos de fechas para rentas, espacios o equipos.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <article className="lg:col-span-5 rounded-2xl bg-[#0F172A] text-white p-8 flex flex-col justify-between shadow-[0_24px_48px_-12px_rgba(15,23,42,0.28)]">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#34D399]">
                <span>ALOJAMIENTOS Y EQUIPOS</span>
                <span>DateRange</span>
              </div>
              <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white leading-snug">
                Agreements por reserva de fechas y depósito de garantía
              </h3>
              <p className="text-sm text-[#CBD5E1] leading-relaxed">
                Bloquea noches o días específicos con pago y fianza resguardados
                en bóveda PDA desde la reserva hasta completar el check-out.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#1E293B] space-y-3">
              <div className="flex items-center justify-between font-mono text-xs text-[#94A3B8]">
                <span>Check-in → Check-out</span>
                <span className="text-white">4 noches · $680 USDC</span>
              </div>
              <div className="flex items-center justify-between font-mono text-xs text-[#94A3B8]">
                <span>Depósito de garantía</span>
                <span className="text-[#34D399]">$150 USDC retenidos</span>
              </div>
            </div>
          </article>

          <div className="lg:col-span-7 divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
            {SECONDARY_VERTICALS.map((item) => (
              <article
                key={item.tag}
                className="py-6 first:pt-4 last:pb-4 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
              >
                <div className="space-y-1.5 max-w-xl">
                  <div className="flex items-center gap-3 text-xs">
                    <span className="font-semibold text-[#4F46E5]">
                      {item.tag}
                    </span>
                    <span className="font-mono text-[#64748B]">
                      {item.agreementType}
                    </span>
                  </div>
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#0F172A]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="font-mono text-[11px] text-[#64748B] shrink-0 sm:text-right pt-1">
                  {item.exampleFlow}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
