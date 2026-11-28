"use client";

import type { MarketWorkspaceMode, OfferItem } from "@/types/offer";

interface OfferCardProps {
  offer: OfferItem;
  mode: MarketWorkspaceMode;
  onFund: (offer: OfferItem) => Promise<void>;
}

export function OfferCard({ offer, mode, onFund }: OfferCardProps) {
  const totalDeposit = offer.basePriceUsdc + offer.requiredClientBondUsdc;

  return (
    <article className="bg-white border border-[#E3E8EE] rounded-2xl p-6 flex flex-col justify-between gap-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] font-semibold text-[#4F46E5] bg-[#EEF2FF] border border-[#C7D2FE] px-2 py-0.5 rounded">
            {offer.metadata.category}
          </span>
          <span className="font-mono text-xs text-[#475569]">
            ★ {offer.providerScore.toFixed(1)} ({offer.providerReviews})
          </span>
        </div>

        <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#0F172A]">
          {offer.metadata.title}
        </h3>
        <p className="text-sm text-[#475569] leading-relaxed">
          {offer.metadata.summary}
        </p>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {offer.metadata.deliverables.map((item) => (
            <span
              key={item}
              className="font-mono text-[11px] text-[#334155] bg-[#F8FAFC] border border-[#E2E8F0] px-2 py-0.5 rounded"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="space-y-3 pt-4 border-t border-[#F1F5F9]">
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div>
            <span className="block font-mono text-[10px] text-[#64748B]">
              PRECIO
            </span>
            <span className="font-mono font-bold text-[#0F172A]">
              ${offer.basePriceUsdc} USDC
            </span>
          </div>
          <div>
            <span className="block font-mono text-[10px] text-[#64748B]">
              BONO PROV.
            </span>
            <span className="font-mono font-semibold text-[#059669]">
              ${offer.providerBondUsdc} USDC
            </span>
          </div>
          <div>
            <span className="block font-mono text-[10px] text-[#64748B]">
              BONO CLI.
            </span>
            <span className="font-mono font-semibold text-[#475569]">
              ${offer.requiredClientBondUsdc} USDC
            </span>
          </div>
        </div>

        {mode === "client" ? (
          <button
            type="button"
            onClick={() => void onFund(offer)}
            className="w-full bg-[#4F46E5] hover:bg-[#4338CA] text-white text-xs font-semibold py-2.5 rounded-lg transition-colors cursor-pointer"
          >
            Financiar oferta (${totalDeposit} USDC en escrow)
          </button>
        ) : (
          <div className="text-center font-mono text-[11px] text-[#64748B] bg-[#F8FAFC] border border-[#E2E8F0] py-2 rounded-lg">
            Cambia a Modo Cliente para contratar
          </div>
        )}
      </div>
    </article>
  );
}
