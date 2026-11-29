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
          className="font-mono text-xs text-[#41337A] hover:underline"
        >
          ← Volver a mercados
        </Link>
        <h1 className="landing-display text-2xl sm:text-3xl font-medium tracking-[-0.015em] mt-2">
          Ofertas del mercado
        </h1>
        <p className="font-mono text-xs text-[#331E36]/65 mt-1 break-all">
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
    <div className="min-h-screen flex flex-col bg-[#ECFEE8] text-[#331E36]">
      <Navbar />
      <main className="flex-1 max-w-[1360px] w-full mx-auto px-5 lg:px-10 pt-10 pb-16">
        <Suspense
          fallback={
            <p className="font-mono text-xs text-[#331E36]/65">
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
