"use client";

import { useMemo, useState } from "react";

import { CreateOfferForm } from "@/components/offers/CreateOfferForm";
import { OfferCard } from "@/components/offers/OfferCard";
import { OfferCardSkeleton } from "@/components/offers/OfferCardSkeleton";
import { useOffers } from "@/hooks/useOffers";
import type { MarketWorkspaceMode } from "@/types/offer";

interface MarketplaceOffersWorkspaceProps {
  marketplacePda: string;
}

export function MarketplaceOffersWorkspace({
  marketplacePda,
}: MarketplaceOffersWorkspaceProps) {
  const { offers, loading, error, submitting, createOffer, fundOffer } =
    useOffers(marketplacePda);

  const [mode, setMode] = useState<MarketWorkspaceMode>("client");
  const [query, setQuery] = useState("");
  const [showCreate, setShowCreate] = useState(false);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return offers;
    return offers.filter(
      (item) =>
        item.metadata.title.toLowerCase().includes(normalized) ||
        item.metadata.summary.toLowerCase().includes(normalized) ||
        item.metadata.category.toLowerCase().includes(normalized),
    );
  }, [offers, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex-1 flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <label htmlFor="offer-search" className="sr-only">
              Buscar ofertas por título o categoría
            </label>
            <input
              id="offer-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar ofertas por título, categoría o palabra clave…"
              className="w-full rounded-full border border-[#331E36]/20 bg-[#F7FFF3] px-4 py-2.5 text-sm text-[#331E36] placeholder:text-[#331E36]/45"
            />
          </div>

          <div
            role="tablist"
            aria-label="Modo de operación en el mercado"
            className="inline-flex rounded-full border border-[#331E36]/15 bg-[#F7FFF3] p-1 self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "client"}
              onClick={() => setMode("client")}
              className={`px-4 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-colors ${
                mode === "client"
                  ? "bg-[#41337A] text-[#ECFEE8]"
                  : "text-[#331E36]/75 hover:text-[#331E36]"
              }`}
            >
              Modo Cliente
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "provider"}
              onClick={() => setMode("provider")}
              className={`px-4 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-colors ${
                mode === "provider"
                  ? "bg-[#331E36] text-[#ECFEE8]"
                  : "text-[#331E36]/75 hover:text-[#331E36]"
              }`}
            >
              Modo Proveedor
            </button>
          </div>
        </div>

        {mode === "provider" && (
          <button
            type="button"
            onClick={() => setShowCreate((prev) => !prev)}
            className="bg-[#331E36] hover:bg-[#41337A] text-[#ECFEE8] text-sm font-medium px-5 py-2.5 rounded-full cursor-pointer shrink-0"
          >
            {showCreate ? "Cerrar formulario" : "+ Crear oferta"}
          </button>
        )}
      </div>

      {mode === "provider" && showCreate && (
        <CreateOfferForm
          marketplacePda={marketplacePda}
          submitting={submitting}
          onCreate={async (input) => {
            const created = await createOffer(input);
            if (created) setShowCreate(false);
            return created;
          }}
        />
      )}

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <OfferCardSkeleton />
          <OfferCardSkeleton />
          <OfferCardSkeleton />
        </div>
      ) : error ? (
        <div className="bg-red-50 border border-red-200 rounded-[20px] p-8 text-sm text-red-700">
          {error}
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-[#F7FFF3] border border-[#331E36]/14 rounded-[20px] p-8 text-sm text-[#331E36]/65">
          No hay ofertas que coincidan con tu búsqueda.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((offer) => (
            <OfferCard
              key={offer.pda}
              offer={offer}
              mode={mode}
              onFund={fundOffer}
            />
          ))}
        </div>
      )}
    </div>
  );
}
