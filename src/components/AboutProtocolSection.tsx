import type { ProtocolPillar } from "@/types/freight";

const PILLARS: ProtocolPillar[] = [
  {
    label: "DINERO RESGUARDADO",
    title: "El pago queda apartado antes de arrancar",
    description:
      "El cliente deposita el valor del flete antes del viaje y ese dinero no se mueve hasta que la carga llega a su destino. Así el gandolero maneja tranquilo y el cliente no arriesga anticipos.",
  },
  {
    label: "CONFIANZA QUE VIAJA CONTIGO",
    title: "Tu historial de cumplimiento te pertenece",
    description:
      "Cada viaje cumplido suma reputación verificada a tu perfil. No importa con qué empresa o corredor trabajes mañana: tu buen trabajo siempre habla por ti.",
  },
  {
    label: "ACUERDO DIRECTO",
    title: "Si hay un imprevisto, se resuelve sin rodeos",
    description:
      "Ante un retraso o novedad en la vía, ambas partes tienen 24 horas para acordar una solución directa sin costos extras. Solo si no hay acuerdo interviene un mediador neutral.",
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
              Un trato claro donde nadie pierde por confiar.
            </h2>
            <p className="text-[#D4E2DC] text-base md:text-lg max-w-[58ch]">
              Pactum nace para que contratar o hacer un flete en gandola deje de
              ser una apuesta. Ponemos reglas claras y automáticas: el pago se
              asegura antes de salir y se libera al entregar, sin intermediarios
              que retengan tu dinero.
            </p>
          </div>
          <div className="lg:col-span-5 lg:text-right font-mono text-xs text-[#E5C97B] tracking-wider uppercase">
            REGLAS CLARAS · CERO INTERMEDIARIOS DISCRECIONALES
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
