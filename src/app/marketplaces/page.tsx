import Link from "next/link";

import { Navbar } from "@/components/layout/Navbar";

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
          </div>
          <Link
            href="/profile"
            className="border border-[#CBD5E1] hover:border-[#94A3B8] bg-white text-[#0F172A] font-medium px-4 py-2 text-sm rounded-md transition-colors"
          >
            Ver mi perfil
          </Link>
        </div>
        <div className="bg-white border border-[#E3E8EE] rounded-xl p-8 text-sm text-[#475569]">
          Aquí se listarán los mercados activos, el formulario de creación de
          marketplace y el registro de rol Cliente o Proveedor por mercado.
        </div>
      </main>
    </div>
  );
}
