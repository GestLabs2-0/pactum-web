"use client";

import { IconArrowRight, IconRoute } from "@tabler/icons-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export function LandingHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div aria-hidden="true" className="h-16" />
      <header
        className={`fixed inset-x-0 z-40 transition-all duration-300 pointer-events-none ${
          scrolled ? "top-4 px-4 md:px-10" : "top-0 px-0"
        }`}
      >
        <div
          className={`pointer-events-auto mx-auto flex items-center justify-between transition-all duration-300 ${
            scrolled
              ? "h-14 max-w-6xl rounded-2xl border border-[#331E36]/15 bg-[#ECFEE8]/85 px-5 backdrop-blur-md shadow-[0_8px_30px_rgba(51,30,54,0.08)]"
              : "h-16 max-w-[1360px] border-b border-[#331E36]/15 bg-[#ECFEE8] px-5 lg:px-10"
          }`}
        >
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
            <Link
              className="text-[#331E36]/75 transition-colors hover:text-[#331E36]"
              href="/profile"
            >
              Perfil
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
              className={`inline-flex items-center gap-2 rounded-full px-4 text-[14px] font-medium transition-all duration-300 ${
                scrolled ? "h-8" : "h-9"
              }`}
              href="/marketplaces"
              style={{ background: "#331E36", color: "#ECFEE8" }}
            >
              Abrir consola
              <IconArrowRight size={15} stroke={2} />
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
