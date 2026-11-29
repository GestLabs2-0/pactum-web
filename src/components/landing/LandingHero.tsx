import { IconArrowRight } from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";


export function LandingHero() {
  return (
    <section className="relative w-full overflow-hidden min-h-[70vh] flex items-center">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          alt="Costa con canal de entrada al puerto — Mike Art en Pexels"
          className="object-cover object-center"
          fill
          priority
          src="https://images.pexels.com/photos/40666608/pexels-photo-40666608.jpeg?auto=compress&cs=tinysrgb&w=1600&q=80"
          unoptimized
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(236,254,232,0.4) 0%, rgba(236,254,232,0.72) 80%, rgba(236,254,232,0.95) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 pt-10 pb-10 lg:px-10">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-10">
          <h1 className="landing-display text-[38px] font-medium leading-[1.06] tracking-[-0.02em] sm:text-[46px] lg:col-span-8 lg:text-[54px] lg:leading-[60px]">
            Acuerdos en USDC con rutas de liberación y disputa.
          </h1>
          <div className="lg:col-span-4">
            <p className="text-[16px] leading-[26px] text-[#331E36]/80">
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

      </div>
    </section>
  );
}
