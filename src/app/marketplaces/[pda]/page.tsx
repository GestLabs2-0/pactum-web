import Link from "next/link";
import { Suspense } from "react";

import { Navbar } from "@/components/layout/Navbar";

async function MarketplacePdaHeader({
  params,
}: {
  params: Promise<{ pda: string }>;
}) {
  const { pda } = await params;

  return (
    <p className="font-mono text-xs text-[#64748B] mt-1 break-all">
      PDA: {pda}
    </p>
  );
}

export default function MarketplaceDetailPage({
  params,
}: {
  params: Promise<{ pda: string }>;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FA] text-[#0F172A]">
      <Navbar />
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 md:px-10 pt-28 pb-16">
        <div className="mb-6">
          <Link
            href="/marketplaces"
            className="font-mono text-xs text-[#4F46E5] hover:underline"
          >
            ← Volver a mercados
          </Link>
          <h1 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight mt-2">
            Ofertas del mercado
          </h1>
          <Suspense
            fallback={
              <p className="font-mono text-xs text-[#94A3B8] mt-1">
                Cargando PDA…
              </p>
            }
          >
            <MarketplacePdaHeader params={params} />
          </Suspense>
        </div>
        <div className="bg-white border border-[#E3E8EE] rounded-xl p-8 text-sm text-[#475569]">
          Espacio de trabajo del mercado con buscador de ofertas, selector de
          modo Cliente/Proveedor, creación de oferta y financiamiento en USDC.
        </div>
      </main>
    </div>
  );
}
