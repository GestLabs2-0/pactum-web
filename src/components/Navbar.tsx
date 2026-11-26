"use client";

import Link from "next/link";

import { AuthButton } from "@/components/AuthButton";

const HAS_PRIVY =
  Boolean(process.env.NEXT_PUBLIC_PRIVY_APP_ID) &&
  process.env.NEXT_PUBLIC_PRIVY_APP_ID !== "your-privy-app-id";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-[#F7F6F2]/95 backdrop-blur-md border-b border-[#D8D4C8]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-[family-name:var(--font-display)] font-extrabold text-xl tracking-wide text-[#161B19]"
        >
          <span>PACTUM CARGA</span>
          <span className="bg-[#0F3D2E] text-[#F7F6F2] font-mono text-[11px] font-semibold px-2 py-0.5">
            GANDOLAS
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-sm text-[#4A5550]">
          <Link href="#ruta" className="hover:text-[#0F3D2E] transition-colors">
            Cómo funciona
          </Link>
          <Link
            href="#nosotros"
            className="hover:text-[#0F3D2E] transition-colors"
          >
            Sobre el protocolo
          </Link>
          <Link
            href="#corredores"
            className="hover:text-[#0F3D2E] transition-colors"
          >
            Corredores
          </Link>
        </nav>

        {HAS_PRIVY ? (
          <AuthButton />
        ) : (
          <Link
            href="#ruta"
            className="bg-[#0F3D2E] hover:bg-[#14523E] text-[#F7F6F2] font-semibold px-5 py-2.5 text-sm transition-colors"
          >
            Publicar flete
          </Link>
        )}
      </div>
    </header>
  );
}
