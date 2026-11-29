import Link from "next/link";

import { Navbar } from "@/components/layout/Navbar";
import { MarketplacesExplorer } from "@/components/marketplaces/MarketplacesExplorer";

export default function MarketplacesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#ECFEE8] text-[#331E36]">
      <Navbar />
      <main className="flex-1 max-w-[1360px] w-full mx-auto px-5 lg:px-10 pt-10 pb-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="font-mono text-[11px] font-semibold text-[#41337A] uppercase">
              Explorador de mercados
            </span>
            <h1 className="landing-display text-3xl font-medium tracking-[-0.015em] mt-1">
              Marketplaces y registro de roles
            </h1>
            <p className="text-sm text-[#331E36]/70 mt-1">
              Crea un mercado, activa tu rol de Cliente o Proveedor y entra a
              explorar o publicar ofertas.
            </p>
          </div>
          <Link
            href="/profile"
            className="border border-[#331E36]/20 hover:border-[#41337A] bg-[#F7FFF3] text-[#331E36] font-medium px-4 py-2 text-sm rounded-full transition-colors self-start sm:self-auto"
          >
            Ver mi perfil
          </Link>
        </div>

        <MarketplacesExplorer />
      </main>
    </div>
  );
}
