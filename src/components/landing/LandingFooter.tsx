import { IconRoute } from "@tabler/icons-react";
import Link from "next/link";

export function LandingFooter() {
  return (
    <footer style={{ background: "#331E36", color: "#ECFEE8" }}>
      <div className="mx-auto max-w-[1360px] px-5 lg:px-10">
        <div
          className="flex flex-col justify-between gap-3 py-6 sm:flex-row sm:items-center"
          style={{ borderTop: "1px solid rgba(236,254,232,0.18)" }}
        >
          <span className="flex items-center gap-2 text-[14px]">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ background: "#6EA4BF" }}
            />
            Desarrollo activo · devnet
          </span>
          <span className="text-[14px] text-[#ECFEE8]/60">
            5 programas desplegados
          </span>
        </div>

        <div className="grid grid-cols-2 gap-8 py-10 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5">
              <span
                className="flex h-6 w-6 items-center justify-center rounded-[6px]"
                style={{ background: "#ECFEE8", color: "#331E36" }}
              >
                <IconRoute size={13} stroke={2} />
              </span>
              <span className="landing-display text-[15px] font-semibold tracking-[0.16em]">
                PACTUM
              </span>
            </div>
            <p className="mt-3 max-w-[30ch] text-[14px] leading-[22px] text-[#ECFEE8]/60">
              Escrow, marketplace y disputas sobre Solana con pagos en USDC.
            </p>
          </div>

          <div>
            <div className="text-[14px] text-[#ECFEE8]/55">Producto</div>
            <div className="mt-3 space-y-2 text-[14px]">
              <Link className="block hover:underline" href="/marketplaces">
                Mercados
              </Link>
              <Link className="block hover:underline" href="/agreements">
                Acuerdos
              </Link>
              <Link className="block hover:underline" href="/disputes">
                Disputas
              </Link>
              <Link className="block hover:underline" href="/profile">
                Perfil
              </Link>
            </div>
          </div>

          <div>
            <div className="text-[14px] text-[#ECFEE8]/55">Protocolo</div>
            <div className="mt-3 space-y-2 text-[14px]">
              <a className="block hover:underline" href="#desarrolladores">
                pactum-config
              </a>
              <a className="block hover:underline" href="#desarrolladores">
                pactum-core
              </a>
              <a className="block hover:underline" href="#desarrolladores">
                pactum-escrow
              </a>
              <a className="block hover:underline" href="#desarrolladores">
                pactum-disputes
              </a>
              <a className="block hover:underline" href="#desarrolladores">
                pactum-treasury
              </a>
            </div>
          </div>

          <div>
            <div className="text-[14px] text-[#ECFEE8]/55">Recursos</div>
            <div className="mt-3 space-y-2 text-[14px]">
              <a className="block hover:underline" href="#desarrolladores">
                Documentación
              </a>
              <a className="block hover:underline" href="#desarrolladores">
                SDK TypeScript
              </a>
              <a className="block hover:underline" href="#desarrolladores">
                Guía de inicialización
              </a>
              <a className="block hover:underline" href="#desarrolladores">
                Estado devnet
              </a>
            </div>
          </div>
        </div>

        <div
          className="flex flex-col justify-between gap-2 py-6 text-[14px] text-[#ECFEE8]/55 sm:flex-row"
          style={{ borderTop: "1px solid rgba(236,254,232,0.18)" }}
        >
          <span>© 2026 Pactum</span>
          <span>Los acuerdos de demostración no mueven fondos reales.</span>
        </div>
      </div>
    </footer>
  );
}
