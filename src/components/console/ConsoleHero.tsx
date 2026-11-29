"use client";

import dynamic from "next/dynamic";
import Link from "next/link";

const VolumetricOrbCanvas = dynamic(
  () =>
    import("@/components/three/VolumetricOrbCanvas").then(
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
    <section className="relative overflow-hidden bg-white border-b border-[#E3E8EE]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-6%] h-[460px] w-[520px] rounded-full opacity-60 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(79,70,229,0.16) 0%, rgba(5,150,105,0.08) 48%, transparent 74%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 pt-28 pb-14 md:pt-36 md:pb-20 flex flex-col md:flex-row items-center justify-between gap-10">
        <div className="max-w-2xl">
          <h1 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-[-0.035em] text-[#0F172A] leading-[1.03] mb-5">
            Acuerdos con pago protegido para cualquier mercado.
          </h1>
          <p className="text-base sm:text-lg text-[#475569] max-w-[54ch] mb-8 leading-relaxed">
            Crea un marketplace o únete a uno existente, registra tu perfil de
            Cliente o Proveedor, busca ofertas y financia acuerdos en USDC con
            escrow verificable y reputación portable.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 mb-10">
            <Link
              href="/marketplaces"
              className="bg-[#4F46E5] hover:bg-[#4338CA] text-white font-semibold px-6 py-3 text-sm rounded-lg shadow-[0_10px_24px_-8px_rgba(79,70,229,0.55)] transition-all"
            >
              Explorar mercados →
            </Link>
            <Link
              href="#como-funciona"
              className="border border-[#CBD5E1] hover:border-[#0F172A] text-[#0F172A] font-medium px-6 py-3 text-sm rounded-lg transition-colors"
            >
              Ver flujo por rol ↓
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-5 border-t border-[#E3E8EE] text-xs text-[#475569]">
            <span>Escrow en bóvedas PDA</span>
            <span aria-hidden="true" className="text-[#CBD5E1]">
              /
            </span>
            <span>Identidad privada SAS</span>
            <span aria-hidden="true" className="text-[#CBD5E1]">
              /
            </span>
            <span>Disputas P2P e híbridas</span>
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
