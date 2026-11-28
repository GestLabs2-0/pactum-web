"use client";

import Link from "next/link";

import { AuthButton } from "@/components/layout/AuthButton";

export function Navbar() {
  return (
    <header className="fixed top-4 inset-x-0 z-40 px-4 md:px-10 pointer-events-none">
      <div className="pointer-events-auto max-w-6xl mx-auto h-14 px-5 flex items-center justify-between rounded-2xl bg-white/80 backdrop-blur-md border border-[#E3E8EE]/90 shadow-[0_8px_30px_rgba(15,23,42,0.06)]">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-[family-name:var(--font-display)] font-extrabold text-base sm:text-lg tracking-tight text-[#0F172A]"
        >
          <span>PACTUM</span>
          <span className="bg-[#EEF2FF] text-[#4F46E5] border border-[#C7D2FE] font-mono text-[10px] font-semibold px-2 py-0.5 rounded">
            MVP
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-sm text-[#475569]">
          <Link
            href="/marketplaces"
            className="hover:text-[#0F172A] transition-colors"
          >
            Mercados
          </Link>
          <Link
            href="/agreements"
            className="hover:text-[#0F172A] transition-colors"
          >
            Acuerdos
          </Link>
          <Link
            href="/disputes"
            className="hover:text-[#0F172A] transition-colors"
          >
            Disputas
          </Link>
          <Link
            href="/profile"
            className="hover:text-[#0F172A] transition-colors"
          >
            Perfil
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] text-[#059669] bg-[#ECFDF5]/90 border border-[#A7F3D0] px-2.5 py-1 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-[#059669]" />
            DEVNET
          </span>
          <AuthButton />
        </div>
      </div>
    </header>
  );
}
