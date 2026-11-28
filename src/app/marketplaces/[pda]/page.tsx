import Link from "next/link";
import { Suspense } from "react";

import { Navbar } from "@/components/layout/Navbar";
import { MarketplaceOffersWorkspace } from "@/components/offers/MarketplaceOffersWorkspace";

async function MarketplaceContent({
  params,
}: {
  params: Promise<{ pda: string }>;
}) {
  const { pda } = await params;

  return (
    <>
      <div className="mb-8">
        <Link
          href="/marketplaces"
          className="font-mono text-xs text-[#4F46E5] hover:underline"
        >
          ← Volver a mercados
        </Link>
        <h1 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight mt-2">
          Ofertas del mercado
        </h1>
        <p className="font-mono text-xs text-[#64748B] mt-1 break-all">
          PDA: {pda}
        </p>
      </div>
      <MarketplaceOffersWorkspace marketplacePda={pda} />
    </>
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
        <Suspense
          fallback={
            <p className="font-mono text-xs text-[#64748B]">
              Cargando espacio del mercado…
            </p>
          }
        >
          <MarketplaceContent params={params} />
        </Suspense>
      </main>
    </div>
  );
}
