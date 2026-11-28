import Image from "next/image";

import type { IdentityPrivacyPillar } from "@/types/landing";

const PILLARS: IdentityPrivacyPillar[] = [
  {
    eyebrow: "Solana Attestation Service · Didit / Sumsub",
    title: "Identidad verificada sin exponer datos personales",
    description:
      "Emitimos attestations compatibles con verificadores como Didit o Sumsub. Tus datos se hashean por completo y nunca quedan públicos.",
  },
  {
    eyebrow: "Inclusión sin fronteras",
    title: "Confianza donde la banca restringe y el trato falla",
    description:
      "En entornos con restricciones bancarias frecuentes y desconfianza entre desconocidos, Pactum aporta reglas claras y fondos resguardados.",
  },
  {
    eyebrow: "Era agéntica",
    title: "Seguridad verificable frente a estafas en línea",
    description:
      "Cuando personas y agentes autónomos negocian en línea, la identidad privada verificable y el escrow resultan vitales para evitar fraudes.",
  },
];

export function IdentityPrivacySection() {
  return (
    <section
      id="privacidad"
      className="bg-[#F6F8FA] border-b border-[#E3E8EE] py-20 md:py-28"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-8">
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#0F172A]">
              Privacidad criptográfica para la nueva era agéntica.
            </h2>

            <div className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
              {PILLARS.map((pillar) => (
                <div key={pillar.eyebrow} className="py-5">
                  <div className="text-xs font-semibold text-[#4F46E5] mb-1">
                    {pillar.eyebrow}
                  </div>
                  <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-[#0F172A] mb-1">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#E3E8EE] bg-white shadow-[0_24px_48px_-12px_rgba(15,23,42,0.12)]">
              <Image
                src="/images/privacy-attestation.jpg"
                alt="Representación 3D de escudo criptográfico y verificación privada en Solana"
                width={1024}
                height={1024}
                className="w-full h-72 sm:h-80 object-cover"
              />
              <div className="p-5 border-t border-[#E3E8EE] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="font-mono text-[11px] text-[#059669] font-semibold">
                    SAS ATTESTATION · HASH VERIFICADO
                  </div>
                  <div className="font-mono text-xs text-[#475569] mt-0.5">
                    sha256: 9f4c82e1…b70a · Emisor: Didit / Sumsub
                  </div>
                </div>
                <span className="font-mono text-[11px] font-semibold text-[#0F172A] bg-[#F1F5F9] px-3 py-1 rounded-full self-start sm:self-auto">
                  0 datos públicos
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
