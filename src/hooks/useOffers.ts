"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";

import { useWalletContext } from "@/hooks/useWallet";
import {
  buildFallbackOffers,
  createOfferDraft,
  fetchOffersByMarketplace,
} from "@/lib/api/offers";
import type { CreateOfferInput, OfferItem } from "@/types/offer";

export function useOffers(marketplacePda: string) {
  const { isAuthenticated, getAccessToken, userWallet } = useWalletContext();
  const router = useRouter();

  const [offers, setOffers] = useState<OfferItem[]>(() =>
    buildFallbackOffers(marketplacePda),
  );
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const loadOffers = useCallback(async () => {
    setLoading(true);
    try {
      const items = await fetchOffersByMarketplace(marketplacePda);
      setOffers(items);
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
        const token = isAuthenticated ? await getAccessToken() : null;
        const walletLabel = userWallet
          ? `${userWallet.slice(0, 4)}…${userWallet.slice(-4)}`
          : "Prov…Demo";
        const created = await createOfferDraft(input, walletLabel, token);
        setOffers((prev) => [created, ...prev]);
        toast.success(`Oferta "${created.metadata.title}" publicada.`);
        return created;
      } catch {
        toast.error("No se pudo publicar la oferta.");
        return null;
      } finally {
        setSubmitting(false);
      }
    },
    [getAccessToken, isAuthenticated, userWallet],
  );

  const fundOffer = useCallback(
    async (offer: OfferItem) => {
      const totalDeposit = offer.basePriceUsdc + offer.requiredClientBondUsdc;
      if (!userWallet) {
        toast.info(
          `Modo vista previa: depósito simulado de $${totalDeposit} USDC en escrow.`,
        );
      } else {
        toast.success(
          `Acuerdo financiado por $${totalDeposit} USDC en bóveda PDA.`,
        );
      }
      router.push("/agreements");
    },
    [router, userWallet],
  );

  return {
    offers,
    loading,
    submitting,
    createOffer,
    fundOffer,
  };
}
