"use client";

import { motion } from "motion/react";
import dynamic from "next/dynamic";
import Link from "next/link";

const TruckCanvas = dynamic(
  () => import("@/components/TruckCanvas").then((mod) => mod.TruckCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-end pr-16 font-mono text-xs text-[#4A5550]">
        Cargando modelo 3D…
      </div>
    ),
  },
);

export function HeroSection() {
  return (
    <section
      id="cotizar"
      className="relative w-full min-h-[600px] lg:min-h-[680px] flex items-center overflow-hidden bg-[#F3EFE4]"
    >
      {/* Subtle architectural coordinate grid + warm brass spotlight behind the 3D truck */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(22, 27, 25, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(22, 27, 25, 0.05) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(circle at 72% 48%, rgba(181, 137, 46, 0.16) 0%, rgba(15, 61, 46, 0.06) 38%, transparent 70%)",
        }}
      />

      {/* Full-bleed 3D Hero Canvas */}
      <div className="absolute inset-0 z-10">
        <TruckCanvas />
      </div>

      {/* Left-side gradient scrim for text readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-r from-[#F3EFE4] via-[#F3EFE4]/90 to-transparent lg:w-[66%]"
      />

      <div className="relative z-30 w-full max-w-7xl mx-auto px-6 md:px-12 py-16 lg:py-24 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-xl pointer-events-auto"
        >
          <h1 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.03] tracking-tight text-[#161B19] mb-5">
            Asegura los pagos de tus fletes.
          </h1>
          <p className="text-lg text-[#4A5550] max-w-[48ch] mb-8">
            Conectamos gandoleros con clientes garantizando pagos seguros en
            USDC y entregas responsables. Sin anticipos perdidos ni
            cancelaciones de último minuto.
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            <Link
              href="#ruta"
              className="bg-[#0F3D2E] hover:bg-[#14523E] text-[#F7F6F2] font-semibold px-6 py-3.5 text-sm transition-colors"
            >
              Ver cómo funciona →
            </Link>
            <Link
              href="#corredores"
              className="border border-[#0F3D2E] text-[#0F3D2E] hover:bg-[#0F3D2E]/5 font-semibold px-6 py-3.5 text-sm transition-colors"
            >
              Corredores activos
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Bottom-right live route telemetry */}
      <div className="pointer-events-none absolute bottom-5 right-6 md:right-12 z-30 hidden sm:flex items-center gap-4 font-mono text-xs text-[#4A5550] tabular-nums bg-white/90 border border-[#D8D4C8] px-3.5 py-2 shadow-sm">
        <span>PTO. CABELLO → VALENCIA</span>
        <span className="text-[#0F3D2E] font-semibold">
          ESCROW: $2,800 USDC
        </span>
      </div>
    </section>
  );
}
