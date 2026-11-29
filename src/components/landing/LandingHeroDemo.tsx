import { IconCheck, IconFileText } from "@tabler/icons-react";
import Link from "next/link";

import { LandingHeroDiagram } from "@/components/landing/LandingHeroDiagram";

export function LandingHeroDemo() {
  return (
    <div className="mt-6 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[760px_480px] lg:gap-10 mb-8 mx-10">
      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 -bottom-5 h-24 rounded-full"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(194,239,235,0.85), rgba(194,239,235,0) 70%)",
            filter: "blur(18px)",
          }}
        />
        <article
          className="relative rounded-[20px] p-5 sm:p-6"
          style={{
            background:
              "linear-gradient(158deg,#F8FFF5 0%,#EFFCEA 52%,#E4FADF 100%)",
            border: "1px solid rgba(51,30,54,0.13)",
          }}
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="landing-display text-[19px] font-medium leading-[26px]">
                Contrato de servicios · Auditoría de tesorería
              </div>
              <div className="mt-1 text-[14px] text-[#331E36]/65">
                Acuerdo por hitos · 3 hitos
              </div>
            </div>
            <span
              className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full px-3 text-[14px]"
              style={{ background: "#C2EFEB" }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ background: "#331E36" }}
              />
              Fondos retenidos
            </span>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-1 text-[14px] sm:grid-cols-2">
            <div className="flex gap-2">
              <span className="text-[#331E36]/60">Cliente</span>
              <span className="font-medium">Fundación Río Claro</span>
            </div>
            <div className="flex gap-2 sm:justify-end">
              <span className="text-[#331E36]/60">Proveedor</span>
              <span className="font-medium">Nodo Auditoría</span>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-4 border-t border-[#331E36]/12 pt-3">
            {[
              { label: "Precio", value: "3.600,00" },
              { label: "Retenido", value: "2.400,00" },
              { label: "Liberado", value: "1.200,00" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-[14px] text-[#331E36]/60">
                  {stat.label}
                </div>
                <div className="landing-display tnum text-[20px] font-medium leading-[26px]">
                  {stat.value}{" "}
                  <span className="text-[14px] font-normal text-[#331E36]/60">
                    USDC
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 space-y-1">
            <div className="grid grid-cols-[minmax(0,1fr)_auto_92px] items-center gap-3 rounded-[10px] px-3 py-2 text-[14px]">
              <span className="flex min-w-0 items-center gap-2">
                <IconCheck className="shrink-0 text-[#331E36]/45" size={15} />
                <span className="truncate">Hito 1 · Diagnóstico de saldos</span>
              </span>
              <span className="tnum text-[#331E36]/60">1.200,00</span>
              <span className="text-right text-[#331E36]/70">Liberado</span>
            </div>

            <div
              className="grid grid-cols-[minmax(0,1fr)_auto_92px] items-center gap-3 rounded-[10px] px-3 py-2 text-[14px]"
              style={{ background: "#41337A", color: "#ECFEE8" }}
            >
              <span className="flex min-w-0 items-center gap-2">
                <IconFileText className="shrink-0" size={15} />
                <span className="truncate">Hito 2 · Informe de hallazgos</span>
              </span>
              <span className="tnum">1.200,00</span>
              <span className="text-right font-medium">Presentado</span>
            </div>

            <div className="grid grid-cols-[minmax(0,1fr)_auto_92px] items-center gap-3 rounded-[10px] px-3 py-2 text-[14px]">
              <span className="flex min-w-0 items-center gap-2">
                <IconFileText
                  className="shrink-0 text-[#331E36]/35"
                  size={15}
                />
                <span className="truncate text-[#331E36]/80">
                  Hito 3 · Cierre de observaciones
                </span>
              </span>
              <span className="tnum text-[#331E36]/55">1.200,00</span>
              <span className="text-right text-[#331E36]/60">Pendiente</span>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-4 border-t border-[#331E36]/12 pt-3">
            <div>
              <div className="text-[14px] text-[#331E36]/60">
                Bóveda del acuerdo
              </div>
              <div className="tnum text-[15px] font-medium">
                2.400,00 USDC retenidos
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Link
                className="inline-flex h-10 items-center rounded-full px-4 text-[14px] font-medium"
                href="/agreements"
                style={{ background: "#331E36", color: "#ECFEE8" }}
              >
                Aprobar hito 2
              </Link>
              <Link
                className="text-[14px] underline decoration-[#331E36]/30 underline-offset-4"
                href="/agreements"
              >
                Condiciones
              </Link>
            </div>
          </div>
        </article>
      </div>

      <LandingHeroDiagram />
    </div>
  );
}
