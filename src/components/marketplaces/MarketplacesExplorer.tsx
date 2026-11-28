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
              className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm text-[#0F172A]"
            />
          </div>

          <div className="inline-flex rounded-xl border border-[#CBD5E1] bg-white p-1">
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
                className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                  kycFilter === opt.id
                    ? "bg-[#0F172A] text-white"
                    : "text-[#475569] hover:text-[#0F172A]"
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
          className="bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors cursor-pointer shrink-0"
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
        <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-sm text-red-700">
          {error}
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white border border-[#E3E8EE] rounded-2xl p-8 text-sm text-[#64748B]">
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
