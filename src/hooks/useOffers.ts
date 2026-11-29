"use client";

import { address, isAddress } from "@solana/kit";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";

import { useCreateFixedAgreement } from "@/hooks/contracts/useAgreementContracts";
import { useCreateOfferTx } from "@/hooks/contracts/useMarketplaceContracts";
import { useWalletContext } from "@/hooks/useWallet";
import { offersApi } from "@/lib/api/OffersApiCalls";
import type { ApiOfferSummary } from "@/types/api";
import type { CreateOfferInput, OfferItem } from "@/types/offer";

function toUsdc(baseUnits: string): number {
  const num = Number(baseUnits);
  return Number.isFinite(num) ? num / 1_000_000 : 0;
}

function toBaseUnits(usdc: number): string {
  return String(Math.round(usdc * 1_000_000));
}

function mapApiOffer(item: ApiOfferSummary, marketplacePda: string): OfferItem {
  return {
    pda: item.pda,
    marketplacePda,
    providerWallet: item.provider.authority,
    metadata: {
      title: item.metadata.title,
      summary: item.metadata.summary,
      category: item.metadata.category,
      deliverables: item.metadata.deliverables,
    },
    basePriceUsdc: toUsdc(item.basePrice),
    providerBondUsdc: toUsdc(item.providerBond),
    requiredClientBondUsdc: toUsdc(item.requiredClientBond),
    approvalWindowSecs: Number(item.approvalWindowSecs) || 86400,
    providerScore: item.provider.ratingAvg,
    providerReviews: item.provider.completedAgreements,
  };
}

export function useOffers(marketplacePda: string) {
  const { userWallet } = useWalletContext();
  const { createOffer: createOfferOnChain, loading: txOffer } =
    useCreateOfferTx();
  const { createFixedAgreement, loading: txFund } = useCreateFixedAgreement();
  const router = useRouter();

  const [offers, setOffers] = useState<OfferItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const loadOffers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await offersApi.list({ marketplacePda });
      if (!result.status || !result.data) {
        const msg = Array.isArray(result.message)
          ? result.message.join(", ")
          : result.message || "No se pudieron cargar las ofertas.";
        setError(msg);
        setOffers([]);
        toast.error(msg);
        return;
      }

      setOffers(result.data.map((item) => mapApiOffer(item, marketplacePda)));
    } finally {
      setLoading(false);
    }
  }, [marketplacePda]);

  useEffect(() => {
    void loadOffers();
  }, [loadOffers]);

  const createOffer = useCallback(
    async (input: CreateOfferInput) => {
      setSubmitting(true);
      try {
        const deliverables = input.deliverablesText
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean);

        const draftRes = await offersApi.createDraft({
          marketplacePda: input.marketplacePda,
          basePrice: toBaseUnits(input.basePriceUsdc),
          providerBond: toBaseUnits(input.providerBondUsdc),
          requiredClientBond: toBaseUnits(input.requiredClientBondUsdc),
          approvalWindowSecs: input.approvalWindowSecs,
          metadata: {
            title: input.title,
            summary: input.summary,
            category: input.category,
            deliverables,
            tags: [],
          },
        });

        if (!draftRes.status || !draftRes.data) {
          const msg = Array.isArray(draftRes.message)
            ? draftRes.message.join(", ")
            : draftRes.message || "No se pudo crear el borrador de la oferta.";
          toast.error(msg);
          return null;
        }

        const draftId = draftRes.data.draftId;
        if (isAddress(marketplacePda)) {
          const tx = await createOfferOnChain({
            marketplacePda: address(marketplacePda),
            contentRef: draftId,
            stateHash: draftId,
            basePriceUsdc: input.basePriceUsdc,
            providerBondUsdc: input.providerBondUsdc,
            requiredClientBondUsdc: input.requiredClientBondUsdc,
            approvalWindowSecs: input.approvalWindowSecs,
          });
          if (!tx.status) return null;
        }

        const created: OfferItem = {
          pda: draftId,
          marketplacePda: input.marketplacePda,
          providerWallet: userWallet ?? "Prov…Demo",
          metadata: {
            title: draftRes.data.metadata.title,
            summary: draftRes.data.metadata.summary,
            category: draftRes.data.metadata.category,
            deliverables: draftRes.data.metadata.deliverables,
          },
          basePriceUsdc: input.basePriceUsdc,
          providerBondUsdc: input.providerBondUsdc,
          requiredClientBondUsdc: input.requiredClientBondUsdc,
          approvalWindowSecs: input.approvalWindowSecs,
          providerScore: 5.0,
          providerReviews: 0,
        };

        setOffers((prev) => [created, ...prev]);
        toast.success(`Oferta "${created.metadata.title}" publicada.`);
        return created;
      } finally {
        setSubmitting(false);
      }
    },
    [createOfferOnChain, marketplacePda, userWallet],
  );

  const fundOffer = useCallback(
    async (offer: OfferItem) => {
      const totalDeposit = offer.basePriceUsdc + offer.requiredClientBondUsdc;
      if (
        isAddress(marketplacePda) &&
        isAddress(offer.pda) &&
        isAddress(offer.providerWallet)
      ) {
        const tx = await createFixedAgreement({
          marketplacePda: address(marketplacePda),
          offerPda: address(offer.pda),
          providerWallet: address(offer.providerWallet),
          totalAmountUsdc: offer.basePriceUsdc,
          clientBondUsdc: offer.requiredClientBondUsdc,
        });
        if (!tx.status) return;
      } else {
        toast.info(
          `Modo vista previa: depósito simulado de $${totalDeposit} USDC en escrow.`,
        );
      }
      router.push("/agreements");
    },
    [createFixedAgreement, marketplacePda, router],
  );

  return {
    offers,
    loading,
    error,
    submitting: submitting || txOffer || txFund,
    createOffer,
    fundOffer,
  };
}
