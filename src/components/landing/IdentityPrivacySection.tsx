import type { IdentityPrivacyPillar } from "@/types/landing";

const PILLARS: IdentityPrivacyPillar[] = [
  {
    eyebrow: "ATTESTATIONS EN SOLANA · DIDIT / SUMSUB",
    title: "Identidad verificada sin exponer datos personales",
    description:
      "Nos apoyamos en Solana Attestation Service para emitir attestations compatibles con verificadores reconocidos como Didit o Sumsub. Los datos personales se hashean por completo, evitando que la información del usuario sea pública.",
  },
  {
    eyebrow: "INCLUSIÓN SIN FRONTERAS",
    title: "Confianza donde la banca restringe y el trato falla",
    description:
      "En entornos donde las restricciones bancarias son frecuentes y la desconfianza entre desconocidos frena el comercio, Pactum ofrece reglas claras y fondos resguardados para operar con seguridad.",
  },
  {
    eyebrow: "ERA AGÉNTICA",
    title: "Seguridad verificable frente a estafas en línea",
    description:
      "A medida que personas y agentes autónomos negocian servicios en línea, contar con identidad privada verificable y pagos en escrow resulta vital para prevenir fraudes.",
  },
];

export function IdentityPrivacySection() {
  return (
    <section
      id="privacidad"
      className="bg-[#F6F8FA] border-b border-[#E3E8EE] py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="max-w-3xl mb-12">
          <span className="font-mono text-[11px] font-semibold tracking-wider text-[#4F46E5] uppercase">
            Privacidad, identidad y contexto real
          </span>
          <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F172A] mt-2">
            Privacidad criptográfica para operar con confianza en la nueva era
            agéntica.
          </h2>
          <p className="text-sm sm:text-base text-[#475569] mt-3 leading-relaxed">
            Validamos la identidad sin convertir al usuario en un registro
            público: la privacidad y la seguridad son la base de cada acuerdo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PILLARS.map((pillar) => (
            <article
              key={pillar.eyebrow}
              className="bg-white border border-[#E3E8EE] rounded-xl p-6 shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
            >
              <span className="inline-block font-mono text-[11px] font-semibold text-[#4F46E5] bg-[#EEF2FF] border border-[#C7D2FE] px-2 py-0.5 rounded mb-4">
                {pillar.eyebrow}
              </span>
              <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#0F172A] mb-2">
                {pillar.title}
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
