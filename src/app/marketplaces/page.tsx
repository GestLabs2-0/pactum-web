import Link from "next/link";

import { Navbar } from "@/components/layout/Navbar";
import { MarketplacesExplorer } from "@/components/marketplaces/MarketplacesExplorer";

export default function MarketplacesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FA] text-[#0F172A]">
      <Navbar />
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 md:px-10 pt-28 pb-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="font-mono text-[11px] font-semibold text-[#4F46E5] uppercase">
              Explorador de mercados
            </span>
            <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight mt-1">
              Marketplaces y registro de roles
            </h1>
            <p className="text-sm text-[#475569] mt-1">
              Crea un mercado, activa tu rol de Cliente o Proveedor y entra a
              explorar o publicar ofertas.
            </p>
          </div>
          <Link
            href="/profile"
            className="border border-[#CBD5E1] hover:border-[#94A3B8] bg-white text-[#0F172A] font-medium px-4 py-2 text-sm rounded-lg transition-colors self-start sm:self-auto"
          >
            Ver mi perfil
          </Link>
        </div>

        <MarketplacesExplorer />
      </main>
    </div>
  );
}
