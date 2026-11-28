"use client";

import { address, isAddress } from "@solana/kit";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";

import { useCreateFixedAgreement } from "@/hooks/contracts/useAgreementContracts";
import { useCreateOfferTx } from "@/hooks/contracts/useMarketplaceContracts";
import { useWalletContext } from "@/hooks/useWallet";
import {
  buildFallbackOffers,
  createOfferDraft,
  fetchOffersByMarketplace,
} from "@/lib/api/offers";
import type { CreateOfferInput, OfferItem } from "@/types/offer";

export function useOffers(marketplacePda: string) {
  const { isAuthenticated, getAccessToken, userWallet } = useWalletContext();
  const { createOffer: createOfferOnChain, loading: txOffer } =
    useCreateOfferTx();
  const { createFixedAgreement, loading: txFund } = useCreateFixedAgreement();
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

        if (isAddress(marketplacePda)) {
          const tx = await createOfferOnChain({
            marketplacePda: address(marketplacePda),
            contentRef: created.pda,
            stateHash: created.pda,
            basePriceUsdc: input.basePriceUsdc,
            providerBondUsdc: input.providerBondUsdc,
            requiredClientBondUsdc: input.requiredClientBondUsdc,
            approvalWindowSecs: input.approvalWindowSecs,
          });
          if (!tx.status) return null;
        }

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
    [
      createOfferOnChain,
      getAccessToken,
      isAuthenticated,
      marketplacePda,
      userWallet,
    ],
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
    submitting: submitting || txOffer || txFund,
    createOffer,
    fundOffer,
  };
}
