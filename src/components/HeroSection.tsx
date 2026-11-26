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
      className="relative w-full min-h-[570px]  flex items-center overflow-hidden"
    >
      {/* Full-bleed 3D Hero Canvas */}
      <div className="absolute inset-0 z-0">
        <TruckCanvas />
      </div>

      {/* Left-side ivory gradient scrim for text readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#F7F6F2] via-[#F7F6F2]/90 to-transparent lg:w-[68%]"
      />

      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-12 py-16 lg:py-24 pointer-events-none">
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
    </section>
  );
}
