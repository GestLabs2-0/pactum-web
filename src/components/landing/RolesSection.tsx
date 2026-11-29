import { IconArrowRight, IconScale } from "@tabler/icons-react";
import Link from "next/link";

export function RolesSection() {
  return (
    <section
      className="mx-auto max-w-[1360px] px-5 pb-16 lg:px-10 lg:pb-20"
      id="roles"
    >
      <h2 className="landing-display max-w-[720px] text-[30px] font-medium leading-[36px] tracking-[-0.015em] sm:text-[38px] sm:leading-[44px]">
        Rutas por rol
      </h2>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-0">
        <div className="lg:pr-10">
          <h3 className="landing-display text-[20px] font-medium">
            Cliente o proveedor
          </h3>
          <div className="mt-5 divide-y divide-[#331E36]/12 border-t border-[#331E36]/12">
            <p className="py-3 text-[15px] leading-[24px]">
              Buscar ofertas en mercados activos.
            </p>
            <p className="py-3 text-[15px] leading-[24px]">
              Aceptar y financiar el acuerdo.
            </p>
            <p className="py-3 text-[15px] leading-[24px]">
              Presentar hitos con hash del entregable.
            </p>
            <p className="py-3 text-[15px] leading-[24px]">
              Aprobar, reclamar o abrir disputa.
            </p>
          </div>
          <Link
            className="mt-5 inline-flex items-center gap-2 text-[14px] font-medium"
            href="/agreements"
          >
            Ir a acuerdos <IconArrowRight size={15} />
          </Link>
        </div>

        <div className="lg:border-l lg:border-[#331E36]/15 lg:px-10">
          <h3 className="landing-display text-[20px] font-medium">
            Operar un marketplace
          </h3>
          <div className="mt-5 divide-y divide-[#331E36]/12 border-t border-[#331E36]/12">
            <p className="py-3 text-[15px] leading-[24px]">
              Definir el modo de disputa del mercado.
            </p>
            <p className="py-3 text-[15px] leading-[24px]">
              Política de integradores: permissionless o allowlist KYC.
            </p>
            <p className="py-3 text-[15px] leading-[24px]">
              Tarifa del protocolo fee_bps y comisión integrator_fee_bps.
            </p>
            <p className="py-3 text-[15px] leading-[24px]">
              Seguir disputas activas y métricas de consenso.
            </p>
          </div>
          <Link
            className="mt-5 inline-flex items-center gap-2 text-[14px] font-medium"
            href="/marketplaces"
          >
            Ir a mercados <IconArrowRight size={15} />
          </Link>
        </div>

        <div className="lg:border-l lg:border-[#331E36]/15 lg:pl-10">
          <h3 className="landing-display text-[20px] font-medium">
            Integrar SDK
          </h3>
          <div className="mt-5 divide-y divide-[#331E36]/12 border-t border-[#331E36]/12">
            <p className="py-3 text-[15px] leading-[24px]">
              CPI entre config, core, escrow, disputes y treasury.
            </p>
            <p className="py-3 text-[15px] leading-[24px]">
              Clientes Codama por programa en TypeScript.
            </p>
            <p className="py-3 text-[15px] leading-[24px]">
              IDL generado y CLI de inicialización de contratos.
            </p>
            <p className="py-3 text-[15px] leading-[24px]">
              Pruebas de integración con LiteSVM.
            </p>
          </div>
          <a
            className="mt-5 inline-flex items-center gap-2 text-[14px] font-medium"
            href="#desarrolladores"
          >
            Ver arquitectura <IconArrowRight size={15} />
          </a>
        </div>
      </div>

      <div className="mt-12 flex flex-col justify-between gap-4 border-t border-[#331E36]/15 pt-6 md:flex-row md:items-center">
        <div className="flex items-start gap-3">
          <IconScale className="mt-1 shrink-0 text-[#331E36]/60" size={18} />
          <div>
            <div className="landing-display text-[17px] font-medium">
              Participar como juez
            </div>
            <p className="mt-1 max-w-[70ch] text-[15px] leading-[24px] text-[#331E36]/70">
              Stake continuo en USDC en la bóveda de tesorería del marketplace;
              slashing por voto discrepante.
            </p>
          </div>
        </div>
        <Link
          className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full px-4 text-[14px] font-medium"
          href="/profile"
          style={{ background: "#331E36", color: "#ECFEE8" }}
        >
          Configurar perfil <IconArrowRight size={15} />
        </Link>
      </div>
    </section>
  );
}
