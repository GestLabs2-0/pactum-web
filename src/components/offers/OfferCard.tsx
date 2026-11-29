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
    <article className="bg-[#F7FFF3] border border-[#331E36]/14 rounded-[20px] p-6 flex flex-col justify-between gap-5">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-medium text-[#331E36] bg-[#C2EFEB] px-2.5 py-0.5 rounded-full">
            {offer.metadata.category}
          </span>
          <span className="font-mono tnum text-xs text-[#331E36]/75">
            ★ {offer.providerScore.toFixed(1)} ({offer.providerReviews})
          </span>
        </div>

        <h3 className="landing-display text-lg font-medium text-[#331E36]">
          {offer.metadata.title}
        </h3>
        <p className="text-sm text-[#331E36]/70 leading-relaxed">
          {offer.metadata.summary}
        </p>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {offer.metadata.deliverables.map((item) => (
            <span
              key={item}
              className="font-mono text-[11px] text-[#331E36]/80 bg-[#ECFEE8] border border-[#331E36]/15 px-2.5 py-0.5 rounded-full"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="space-y-3 pt-4 border-t border-[#331E36]/12">
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div>
            <span className="block font-mono text-[10px] text-[#331E36]/60">
              PRECIO
            </span>
            <span className="font-mono tnum font-medium text-[#331E36]">
              ${offer.basePriceUsdc} USDC
            </span>
          </div>
          <div>
            <span className="block font-mono text-[10px] text-[#331E36]/60">
              BONO PROV.
            </span>
            <span className="font-mono tnum font-medium text-[#41337A]">
              ${offer.providerBondUsdc} USDC
            </span>
          </div>
          <div>
            <span className="block font-mono text-[10px] text-[#331E36]/60">
              BONO CLI.
            </span>
            <span className="font-mono tnum font-medium text-[#331E36]/80">
              ${offer.requiredClientBondUsdc} USDC
            </span>
          </div>
        </div>

        {mode === "client" ? (
          <button
            type="button"
            onClick={() => void onFund(offer)}
            className="w-full bg-[#331E36] hover:bg-[#41337A] text-[#ECFEE8] text-xs font-medium py-2.5 rounded-full transition-colors cursor-pointer"
          >
            Financiar oferta (${totalDeposit} USDC en escrow)
          </button>
        ) : (
          <div className="text-center font-mono text-[11px] text-[#331E36]/65 bg-[#ECFEE8] border border-[#331E36]/15 py-2 rounded-full">
            Cambia a Modo Cliente para contratar
          </div>
        )}
      </div>
    </article>
  );
}
