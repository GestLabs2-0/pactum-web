import type { ProtocolStep } from "@/types/landing";

const STEPS: ProtocolStep[] = [
  {
    step: "01",
    title: "Conecta tu cuenta",
    description:
      "Inicia sesión con correo, Google o wallet. Privy crea automáticamente una wallet Solana embebida lista para firmar.",
    routeLabel: "Privy Auth",
  },
  {
    step: "02",
    title: "Crea o elige un mercado",
    description:
      "Explora mercados activos o lanza uno propio definiendo su modo de resolución de disputas y requisitos de verificación.",
    routeLabel: "/marketplaces",
  },
  {
    step: "03",
    title: "Registra tu rol e identidad",
    description:
      "Activa tu perfil de Proveedor o Cliente. Si el mercado exige KYC, la emisión de identidad se valida con attestations de Solana Attestation Service (SAS).",
    routeLabel: "SAS · Cliente · Proveedor",
  },
  {
    step: "04",
    title: "Busca, financia y liquida",
    description:
      "Filtra ofertas disponibles, deposita el monto en escrow USDC y libera el pago al aprobar el entregable final.",
    routeLabel: "/agreements",
  },
];

export function ProtocolExplanationSection() {
  return (
    <section
      id="como-funciona"
      className="bg-[#F6F8FA] border-b border-[#E3E8EE] py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] font-semibold tracking-wider text-[#4F46E5] uppercase">
              Cómo usar Pactum
            </span>
            <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F172A] mt-2">
              Del mercado al acuerdo financiado en cuatro pasos claros.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#475569] max-w-[44ch]">
            Cada pantalla cumple una sola tarea para que puedas probar el ciclo
            completo sin saturar la vista principal.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STEPS.map((item) => (
            <article
              key={item.step}
              className="bg-white border border-[#E3E8EE] rounded-xl p-6 flex flex-col justify-between shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs font-semibold text-[#4F46E5] bg-[#EEF2FF] border border-[#C7D2FE] px-2 py-0.5 rounded">
                    {item.step}
                  </span>
                  <span className="font-mono text-[11px] text-[#64748B]">
                    {item.routeLabel}
                  </span>
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#0F172A] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
