import { IconArrowRight } from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";

import { LandingHeroDemo } from "@/components/landing/LandingHeroDemo";

export function LandingHero() {
  return (
    <section className="mx-auto max-w-[1360px] px-5 pt-10 pb-6 lg:px-10">
      <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-10">
        <h1 className="landing-display text-[38px] font-medium leading-[1.06] tracking-[-0.02em] sm:text-[46px] lg:col-span-8 lg:text-[54px] lg:leading-[60px]">
          Acuerdos en USDC con rutas de liberación y disputa.
        </h1>
        <div className="lg:col-span-4">
          <p className="text-[16px] leading-[26px] text-[#331E36]/70">
            Escrow en bóvedas PDA, perfiles con identidad SAS y resolución por
            negociación, jurado o integrador sobre Solana.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <Link
              className="inline-flex h-10 items-center gap-2 rounded-full px-4 text-[14px] font-medium"
              href="/marketplaces"
              style={{ background: "#331E36", color: "#ECFEE8" }}
            >
              Explorar mercados
              <IconArrowRight size={15} stroke={2} />
            </Link>
            <a
              className="text-[14px] underline decoration-[#331E36]/30 underline-offset-4"
              href="#tipos"
            >
              Ver tipos de acuerdo
            </a>
          </div>
        </div>
      </div>

      <div className="mt-6 overflow-hidden rounded-[14px]">
        <Image
          alt="Costa con canal de entrada al puerto — Mike Art en Pexels"
          className="h-[120px] w-full object-cover object-center"
          height={120}
          src="https://images.pexels.com/photos/40666608/pexels-photo-40666608.jpeg?auto=compress&cs=tinysrgb&w=1600&q=80"
          unoptimized
          width={1600}
        />
      </div>

      <LandingHeroDemo />
    </section>
  );
}
