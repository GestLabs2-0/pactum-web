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
  ArbiterOnly: "Integrador",
};

export function MarketplaceCard({
  marketplace,
  onRegisterRole,
}: MarketplaceCardProps) {
  const shortPda = `${marketplace.pda.slice(0, 6)}…${marketplace.pda.slice(-4)}`;

  return (
    <article className="bg-[#F7FFF3] border border-[#331E36]/14 rounded-[20px] p-6 flex flex-col justify-between gap-5">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] text-[#331E36]/65">
            PDA: {shortPda}
          </span>
          <span
            className={`font-mono text-[11px] font-medium px-2.5 py-0.5 rounded-full ${
              marketplace.clientRequiresKyc
                ? "bg-[#41337A] text-[#ECFEE8]"
                : "bg-[#C2EFEB] text-[#331E36]"
            }`}
          >
            {marketplace.clientRequiresKyc ? "KYC · SAS" : "Sin KYC"}
          </span>
        </div>

        <h3 className="landing-display text-lg font-medium text-[#331E36]">
          {marketplace.name}
        </h3>

        <div className="flex flex-wrap items-center gap-2 text-xs text-[#331E36]/75">
          <span className="font-mono bg-[#C2EFEB]/70 px-2.5 py-0.5 rounded-full text-[#331E36]">
            {DISPUTE_LABEL[marketplace.disputeMode]}
          </span>
          <span className="font-mono tnum text-[#331E36]/65">
            Jury fee mín: ${marketplace.minJuryFeeUsdc} USDC
          </span>
        </div>
      </div>

      <div className="space-y-3 pt-4 border-t border-[#331E36]/12">
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            disabled={marketplace.clientRegistered}
            onClick={() => void onRegisterRole(marketplace.pda, "client")}
            className={`text-xs font-medium px-3 py-2 rounded-full border transition-colors cursor-pointer ${
              marketplace.clientRegistered
                ? "bg-[#C2EFEB] border-[#331E36]/15 text-[#331E36] cursor-default"
                : "bg-[#ECFEE8] border-[#331E36]/20 hover:border-[#41337A] text-[#331E36]"
            }`}
          >
            {marketplace.clientRegistered ? "Cliente activo ✓" : "Ser Cliente"}
          </button>

          <button
            type="button"
            disabled={marketplace.providerRegistered}
            onClick={() => void onRegisterRole(marketplace.pda, "provider")}
            className={`text-xs font-medium px-3 py-2 rounded-full border transition-colors cursor-pointer ${
              marketplace.providerRegistered
                ? "bg-[#C2EFEB] border-[#331E36]/15 text-[#331E36] cursor-default"
                : "bg-[#ECFEE8] border-[#331E36]/20 hover:border-[#41337A] text-[#331E36]"
            }`}
          >
            {marketplace.providerRegistered
              ? "Proveedor activo ✓"
              : "Ser Proveedor"}
          </button>
        </div>

        <Link
          href={`/marketplaces/${marketplace.pda}`}
          className="block w-full text-center bg-[#331E36] hover:bg-[#41337A] text-[#ECFEE8] text-xs font-medium py-2.5 rounded-full transition-colors"
        >
          Entrar al mercado y ver ofertas →
        </Link>
      </div>
    </article>
  );
}
