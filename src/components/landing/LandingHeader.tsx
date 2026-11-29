import { IconArrowRight, IconRoute } from "@tabler/icons-react";
import Link from "next/link";

export function LandingHeader() {
  return (
    <header className="border-b border-[#331E36]/15">
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between px-5 lg:px-10">
        <Link className="flex items-center gap-2.5" href="/">
          <span
            className="flex h-6 w-6 items-center justify-center rounded-[6px]"
            style={{ background: "#331E36", color: "#ECFEE8" }}
          >
            <IconRoute size={13} stroke={2} />
          </span>
          <span className="landing-display text-[15px] font-semibold tracking-[0.16em]">
            PACTUM
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-[14px] lg:flex">
          <Link
            className="text-[#331E36]/75 transition-colors hover:text-[#331E36]"
            href="/agreements"
          >
            Acuerdos
          </Link>
          <a
            className="text-[#331E36]/75 transition-colors hover:text-[#331E36]"
            href="#tipos"
          >
            Tipos de acuerdo
          </a>
          <a
            className="text-[#331E36]/75 transition-colors hover:text-[#331E36]"
            href="#disputas"
          >
            Disputas
          </a>
          <a
            className="text-[#331E36]/75 transition-colors hover:text-[#331E36]"
            href="#desarrolladores"
          >
            Desarrolladores
          </a>
        </nav>

        <div className="flex items-center gap-4">
          <span className="hidden items-center gap-1.5 text-[14px] text-[#331E36]/70 sm:flex">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ background: "#331E36" }}
            />
            Devnet
          </span>
          <Link
            className="inline-flex h-9 items-center gap-2 rounded-full px-4 text-[14px] font-medium"
            href="/marketplaces"
            style={{ background: "#331E36", color: "#ECFEE8" }}
          >
            Abrir consola
            <IconArrowRight size={15} stroke={2} />
          </Link>
        </div>
      </div>
    </header>
  );
}
