import { IconArrowRight } from "@tabler/icons-react";
import Link from "next/link";

import { LandingHeroDemo } from "@/components/landing/LandingHeroDemo";

export function AudienceStripSection() {
  return (
    <>
      <LandingHeroDemo />

      <section className="border-y border-[#331E36]/15">
        <div className="mx-auto max-w-[1360px] px-5 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3">
            <Link
              className="group flex items-center justify-between gap-4 border-t border-[#331E36]/15 py-6 first:border-t-0 md:h-24 md:border-t-0 md:border-l md:border-[#331E36]/15 md:py-0 md:pl-8 md:first:border-l-0 md:first:pl-0"
              href="/agreements"
            >
              <span>
                <span className="landing-display block text-[18px] font-medium">
                  Cliente o proveedor
                </span>
                <span className="mt-1 block text-[14px] text-[#331E36]/65">
                  Aceptar, financiar y aprobar acuerdos
                </span>
              </span>
              <IconArrowRight
                className="shrink-0 text-[#331E36]/35 transition-colors group-hover:text-[#331E36]"
                size={18}
              />
            </Link>

            <Link
              className="group flex items-center justify-between gap-4 border-t border-[#331E36]/15 py-6 md:h-24 md:border-t-0 md:border-l md:border-[#331E36]/15 md:py-0 md:pl-8"
              href="/marketplaces"
            >
              <span>
                <span className="landing-display block text-[18px] font-medium">
                  Operar un marketplace
                </span>
                <span className="mt-1 block text-[14px] text-[#331E36]/65">
                  Modo de disputa, tarifas y allowlist
                </span>
              </span>
              <IconArrowRight
                className="shrink-0 text-[#331E36]/35 transition-colors group-hover:text-[#331E36]"
                size={18}
              />
            </Link>

            <a
              className="group flex items-center justify-between gap-4 border-t border-[#331E36]/15 py-6 md:h-24 md:border-t-0 md:border-l md:border-[#331E36]/15 md:py-0 md:pl-8"
              href="#desarrolladores"
            >
              <span>
                <span className="landing-display block text-[18px] font-medium">
                  Integrar SDK
                </span>
                <span className="mt-1 block text-[14px] text-[#331E36]/65">
                  Cinco clientes Codama y CPI
                </span>
              </span>
              <IconArrowRight
                className="shrink-0 text-[#331E36]/35 transition-colors group-hover:text-[#331E36]"
                size={18}
              />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
