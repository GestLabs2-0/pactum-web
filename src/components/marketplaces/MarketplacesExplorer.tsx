"use client";

import { useMemo, useState } from "react";

import { CreateMarketplaceForm } from "@/components/marketplaces/CreateMarketplaceForm";
import { MarketplaceCard } from "@/components/marketplaces/MarketplaceCard";
import { MarketplaceCardSkeleton } from "@/components/marketplaces/MarketplaceCardSkeleton";
import { useMarketplaces } from "@/hooks/useMarketplaces";

export function MarketplacesExplorer() {
  const {
    marketplaces,
    loading,
    error,
    submitting,
    createMarketplace,
    registerRole,
  } = useMarketplaces();

  const [query, setQuery] = useState("");
  const [kycFilter, setKycFilter] = useState<"all" | "kyc" | "open">("all");
  const [showCreate, setShowCreate] = useState(false);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return marketplaces.filter((item) => {
      const matchesText =
        !normalized ||
        item.name.toLowerCase().includes(normalized) ||
        item.pda.toLowerCase().includes(normalized);
      const matchesKyc =
        kycFilter === "all" ||
        (kycFilter === "kyc" && item.clientRequiresKyc) ||
        (kycFilter === "open" && !item.clientRequiresKyc);
      return matchesText && matchesKyc;
    });
  }, [kycFilter, marketplaces, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex-1 flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <label htmlFor="market-search" className="sr-only">
              Buscar mercado por nombre o PDA
            </label>
            <input
              id="market-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar mercado por nombre o PDA…"
              className="w-full rounded-full border border-[#331E36]/20 bg-[#F7FFF3] px-4 py-2.5 text-sm text-[#331E36] placeholder:text-[#331E36]/45"
            />
          </div>

          <div className="inline-flex rounded-full border border-[#331E36]/15 bg-[#F7FFF3] p-1">
            {(
              [
                { id: "all", label: "Todos" },
                { id: "open", label: "Sin KYC" },
                { id: "kyc", label: "Con KYC" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setKycFilter(opt.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-colors ${
                  kycFilter === opt.id
                    ? "bg-[#41337A] text-[#ECFEE8]"
                    : "text-[#331E36]/75 hover:text-[#331E36]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowCreate((prev) => !prev)}
          className="bg-[#331E36] hover:bg-[#41337A] text-[#ECFEE8] text-sm font-medium px-5 py-2.5 rounded-full transition-colors cursor-pointer shrink-0"
        >
          {showCreate ? "Cerrar formulario" : "+ Crear marketplace"}
        </button>
      </div>

      {showCreate && (
        <CreateMarketplaceForm
          submitting={submitting}
          onCreate={async (input) => {
            const created = await createMarketplace(input);
            if (created) setShowCreate(false);
            return created;
          }}
        />
      )}

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <MarketplaceCardSkeleton />
          <MarketplaceCardSkeleton />
          <MarketplaceCardSkeleton />
        </div>
      ) : error ? (
        <div className="bg-red-50 border border-red-200 rounded-[20px] p-8 text-sm text-red-700">
          {error}
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-[#F7FFF3] border border-[#331E36]/14 rounded-[20px] p-8 text-sm text-[#331E36]/65">
          No se encontraron mercados para esa búsqueda.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <MarketplaceCard
              key={item.pda}
              marketplace={item}
              onRegisterRole={registerRole}
            />
          ))}
        </div>
      )}
    </div>
  );
}
