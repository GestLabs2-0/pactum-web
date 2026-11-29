import type { ComponentType, SVGProps } from "react";

import {
  AgentNetworkIcon,
  CalendarRangeIcon,
  CodeMilestoneIcon,
  TruckRouteIcon,
} from "@/icons/VerticalIcons";
import type { VerticalExample } from "@/types/landing";

interface VerticalCardData extends VerticalExample {
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
}

const VERTICALS: VerticalCardData[] = [
  {
    tag: "Alojamientos y equipos",
    agreementType: "Agreement por reserva (DateRange)",
    title: "Rentas temporales y reservas por fechas",
    description:
      "Bloquea fechas de check-in y check-out con pago y depósito de garantía en bóveda PDA hasta completar la estadía.",
    exampleFlow: "Reserva por noches → Check-in → Liberación automática",
    Icon: CalendarRangeIcon,
  },
  {
    tag: "Logística y carga",
    agreementType: "Agreement Fixed (1 milestone)",
    title: "Fletes y transporte verificado",
    description:
      "Asegura el pago del traslado antes de salir y respalda el cumplimiento con bono del transportista y resolución por integrador.",
    exampleFlow: "Escrow previo → Entrega en destino → Pago en USDC",
    Icon: TruckRouteIcon,
  },
  {
    tag: "Servicios digitales",
    agreementType: "Agreement Fixed (Hito verificable)",
    title: "Desarrollo, diseño y auditorías",
    description:
      "Contrata talento global sin fricción bancaria, vinculando cada liberación a entregables con hash verificable.",
    exampleFlow: "Oferta → Entregable registrado → Aprobación y reseña",
    Icon: CodeMilestoneIcon,
  },
  {
    tag: "Era agéntica",
    agreementType: "Agreements programables",
    title: "Comercio entre personas y agentes",
    description:
      "Permite que operadores o agentes autónomos cierren tratos con identidad privada SAS y cero custodia discrecional.",
    exampleFlow: "Identidad SAS → Escrow PDA → Liquidación sin estafas",
    Icon: AgentNetworkIcon,
  },
];

export function VerticalsSection() {
  return (
    <section
      id="verticales"
      className="bg-white border-b border-[#E3E8EE] py-20 md:py-28"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="max-w-2xl mb-12">
          <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#0F172A]">
            Un protocolo adaptable a múltiples industrias.
          </h2>
          <p className="text-base text-[#475569] mt-3 leading-relaxed">
            Desde acuerdos por entregable único hasta{" "}
            <strong className="text-[#0F172A]">agreements por reserva</strong>{" "}
            basados en rangos de fechas para rentas, espacios o equipos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {VERTICALS.map(({ Icon, ...item }) => (
            <article
              key={item.tag}
              className="rounded-2xl border border-[#E3E8EE] bg-[#F6F8FA]/70 p-6 flex items-start gap-5 hover:border-[#C7D2FE] hover:bg-white transition-colors"
            >
              <div className="h-12 w-12 rounded-xl bg-[#EEF2FF] border border-[#C7D2FE] text-[#4F46E5] flex items-center justify-center shrink-0">
                <Icon className="h-6 w-6" />
              </div>

              <div className="space-y-2 flex-1 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#4F46E5]">
                    {item.tag}
                  </span>
                  <span className="font-mono text-[11px] text-[#059669] font-semibold">
                    {item.agreementType}
                  </span>
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#0F172A]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {item.description}
                </p>
                <div className="pt-2 border-t border-[#E2E8F0] font-mono text-xs text-[#64748B]">
                  {item.exampleFlow}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
