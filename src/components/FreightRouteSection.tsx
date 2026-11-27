"use client";

import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef, useState } from "react";

import { MiniTruckIcon } from "@/icons/MiniTruckIcon";
import type { FreightStage } from "@/types/freight";

const ROUTE_DASHES = Array.from({ length: 28 }, (_, idx) => `dash-${idx}`);

const STAGES: FreightStage[] = [
  {
    title: "1. Bloqueo previo en USDC",
    body: "El cliente deposita el 100 % del flete antes de encender el motor. El gandolero puede sumar una fianza opcional que respalda su cumplimiento.",
  },
  {
    title: "2. Despacho con identidad verificada",
    body: "Ambas partes operan con verificación de identidad y reputación portable entre corredores, sin exponer datos privados en la red.",
  },
  {
    title: "3. Entrega confirmada y liberación en 24h",
    body: "Al recibir la carga, el cliente aprueba el pago al instante—o los fondos se liberan automáticamente al vencer la ventana de 24 horas.",
  },
  {
    title: "4. Resolución directa P2P sin costo",
    body: "Si ocurre un retraso o novedad en carretera, se abre una ventana de acuerdo directo de 24h antes de escalar a un árbitro de carga.",
  },
];

export function FreightRouteSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const truckY = useTransform(scrollYProgress, [0, 1], ["0%", "84%"]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const nextIndex = Math.min(
      STAGES.length - 1,
      Math.max(0, Math.floor(latest * STAGES.length)),
    );
    setActiveIndex(nextIndex);
  });

  return (
    <section
      id="ruta"
      ref={containerRef}
      className="bg-white border-t-2 border-[#0F3D2E] py-20 lg:py-28"
    >
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-bold tracking-tight text-[#161B19] mb-3">
            Recorre la ruta de un flete protegido
          </h2>
          <p className="text-[#4A5550] text-base max-w-xl mx-auto">
            Cada etapa del viaje queda respaldada en escrow desde la salida en
            patio hasta la descarga final.
          </p>
        </div>

        <div className="relative pl-20 md:pl-24">
          {/* Route lane */}
          <div
            aria-hidden="true"
            className="absolute left-6 md:left-8 top-0 bottom-0 w-5 bg-black border-x border-black"
          />
          <div
            aria-hidden="true"
            className="absolute left-[29px] md:left-[41px] top-0 bottom-0 w-0.5 flex flex-col justify-between overflow-hidden"
          >
            {ROUTE_DASHES.map((dashId) => (
              <span
                key={dashId}
                className="w-full h-4 bg-[#B5892E] shrink-0 my-2"
              />
            ))}
          </div>

          {/* Scroll-driven mini truck */}
          <motion.div
            aria-hidden="true"
            style={{ top: truckY }}
            className="absolute left-[5px] md:left-[17px] z-20 pointer-events-none drop-shadow-[0_8px_14px_rgba(15,61,46,0.22)]"
          >
            <MiniTruckIcon />
          </motion.div>

          <div className="space-y-10">
            {STAGES.map((stage, idx) => {
              const isActive = idx === activeIndex;
              return (
                <article
                  key={stage.title}
                  className={`border p-7 md:p-8 transition-all duration-300 ${
                    isActive
                      ? "bg-[#EEF4F1] border-[#0F3D2E] shadow-md scale-[1.01]"
                      : "bg-[#F7F6F2] border-[#D8D4C8] opacity-75"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 mb-2.5">
                    <h3 className="font-[family-name:var(--font-display)] text-xl md:text-2xl font-bold text-[#0F3D2E]">
                      {stage.title}
                    </h3>
                    {isActive && (
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 bg-[#0F3D2E] text-[#F7F6F2] shrink-0">
                        En ruta
                      </span>
                    )}
                  </div>
                  <p className="text-[#4A5550] text-base max-w-[65ch]">
                    {stage.body}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
