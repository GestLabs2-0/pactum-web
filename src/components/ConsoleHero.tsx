"use client";

import dynamic from "next/dynamic";
import Link from "next/link";

const VolumetricOrbCanvas = dynamic(
  () =>
    import("@/components/VolumetricOrbCanvas").then(
      (mod) => mod.VolumetricOrbCanvas,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="w-[320px] h-[320px] sm:w-[390px] sm:h-[390px] lg:w-[440px] lg:h-[440px] flex items-center justify-center font-mono text-xs text-[#64748B]">
        Cargando orbe…
      </div>
    ),
  },
);

export function ConsoleHero() {
  return (
    <section className="bg-white border-b border-[#E3E8EE]">
      <div className="max-w-7xl mx-auto px-6 md:px-10 pt-24 pb-10 md:pt-28 md:pb-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold text-[#4F46E5] bg-[#EEF2FF] border border-[#C7D2FE] px-2.5 py-1 rounded mb-4">
            PROTOCOLO COMERCIAL ABIERTO · CONSOLA INTERACTIVA
          </div>
          <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F172A] leading-[1.06] mb-4">
            Acuerdos con pago protegido para cualquier mercado.
          </h1>
          <p className="text-base sm:text-lg text-[#475569] max-w-[56ch] mb-6">
            Crea un marketplace, registra un proveedor y un cliente, y prueba
            cómo Pactum aparta el pago, construye reputación portable y resuelve
            disputas sin rodeos.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="#consola"
              className="bg-[#4F46E5] hover:bg-[#4338CA] text-white font-semibold px-5 py-2.5 text-sm rounded-md transition-colors"
            >
              Crear marketplace ↓
            </Link>
            <Link
              href="#estado"
              className="border border-[#CBD5E1] hover:border-[#94A3B8] text-[#0F172A] font-medium px-5 py-2.5 text-sm rounded-md transition-colors"
            >
              Ver estado en vivo
            </Link>
          </div>
        </div>

        <div className="shrink-0 flex flex-col items-center">
          <VolumetricOrbCanvas />
          <span className="font-mono text-[11px] text-[#64748B] mt-1">
            Mueve el cursor o haz clic en el orbe
          </span>
        </div>
      </div>
    </section>
  );
}
