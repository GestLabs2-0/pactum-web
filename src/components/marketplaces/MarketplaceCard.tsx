"use client";

import Link from "next/link";

import type { DisputeMode } from "@/types/console";
import type { MarketplaceItem } from "@/types/marketplace";

interface MarketplaceCardProps {
  marketplace: MarketplaceItem;
  onRegisterRole: (pda: string, role: "client" | "provider") => Promise<void>;
}

const DISPUTE_LABEL: Record<DisputeMode, string> = {
  Hybrid: "Modelo Híbrido",
  DecentralizedJury: "Jurado Descentralizado",
  ArbiterOnly: "Árbitro Regulado",
};

export function MarketplaceCard({
  marketplace,
  onRegisterRole,
}: MarketplaceCardProps) {
  const shortPda = `${marketplace.pda.slice(0, 6)}…${marketplace.pda.slice(-4)}`;

  return (
    <article className="bg-white border border-[#E3E8EE] rounded-2xl p-6 flex flex-col justify-between gap-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] text-[#64748B]">
            PDA: {shortPda}
          </span>
          <span
            className={`font-mono text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
              marketplace.clientRequiresKyc
                ? "text-[#4F46E5] bg-[#EEF2FF] border-[#C7D2FE]"
                : "text-[#059669] bg-[#ECFDF5] border-[#A7F3D0]"
            }`}
          >
            {marketplace.clientRequiresKyc ? "KYC · SAS" : "Sin KYC"}
          </span>
        </div>

        <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#0F172A]">
          {marketplace.name}
        </h3>

        <div className="flex flex-wrap items-center gap-2 text-xs text-[#475569]">
          <span className="font-mono bg-[#F8FAFC] border border-[#E2E8F0] px-2 py-0.5 rounded">
            {DISPUTE_LABEL[marketplace.disputeMode]}
          </span>
          <span className="font-mono text-[#64748B]">
            Jury fee mín: ${marketplace.minJuryFeeUsdc} USDC
          </span>
        </div>
      </div>

      <div className="space-y-3 pt-4 border-t border-[#F1F5F9]">
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            disabled={marketplace.clientRegistered}
            onClick={() => void onRegisterRole(marketplace.pda, "client")}
            className={`text-xs font-semibold px-3 py-2 rounded-lg border transition-colors cursor-pointer ${
              marketplace.clientRegistered
                ? "bg-[#ECFDF5] border-[#A7F3D0] text-[#059669] cursor-default"
                : "bg-white border-[#CBD5E1] hover:border-[#4F46E5] text-[#0F172A]"
            }`}
          >
            {marketplace.clientRegistered ? "Cliente activo ✓" : "Ser Cliente"}
          </button>

          <button
            type="button"
            disabled={marketplace.providerRegistered}
            onClick={() => void onRegisterRole(marketplace.pda, "provider")}
            className={`text-xs font-semibold px-3 py-2 rounded-lg border transition-colors cursor-pointer ${
              marketplace.providerRegistered
                ? "bg-[#ECFDF5] border-[#A7F3D0] text-[#059669] cursor-default"
                : "bg-white border-[#CBD5E1] hover:border-[#4F46E5] text-[#0F172A]"
            }`}
          >
            {marketplace.providerRegistered
              ? "Proveedor activo ✓"
              : "Ser Proveedor"}
          </button>
        </div>

        <Link
          href={`/marketplaces/${marketplace.pda}`}
          className="block w-full text-center bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-semibold py-2.5 rounded-lg transition-colors"
        >
          Entrar al mercado y ver ofertas →
        </Link>
      </div>
    </article>
  );
}
