"use client";

import { address, isAddress } from "@solana/kit";
import { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";

import {
  useInitMarketplace,
  useInitRole,
} from "@/hooks/contracts/useMarketplaceContracts";
import { useWalletContext } from "@/hooks/useWallet";
import {
  createMarketplaceDraft,
  FALLBACK_MARKETPLACES,
  fetchMarketplaceRoles,
  fetchMarketplaces,
} from "@/lib/api/marketplaces";
import type {
  CreateMarketplaceInput,
  MarketplaceItem,
} from "@/types/marketplace";

export function useMarketplaces() {
  const { isAuthenticated, getAccessToken } = useWalletContext();
  const { initMarketplace, loading: txCreating } = useInitMarketplace();
  const { initRole } = useInitRole();

  const [marketplaces, setMarketplaces] = useState<MarketplaceItem[]>(
    FALLBACK_MARKETPLACES,
  );
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const loadMarketplaces = useCallback(async () => {
    setLoading(true);
    try {
      const items = await fetchMarketplaces();
      if (isAuthenticated) {
        const token = await getAccessToken();
        if (token) {
          const enriched = await Promise.all(
            items.map(async (item) => {
              const roles = await fetchMarketplaceRoles(item.pda, token);
              return roles
                ? {
                    ...item,
                    clientRegistered: roles.client,
                    providerRegistered: roles.provider,
                  }
                : item;
            }),
          );
          setMarketplaces(enriched);
          return;
        }
      }
      setMarketplaces(items);
    } finally {
      setLoading(false);
    }
  }, [getAccessToken, isAuthenticated]);

  useEffect(() => {
    void loadMarketplaces();
  }, [loadMarketplaces]);

  const createMarketplace = useCallback(
    async (input: CreateMarketplaceInput) => {
      setSubmitting(true);
      try {
        const txResult = await initMarketplace(input);
        if (!txResult.status) return null;

        const token = isAuthenticated ? await getAccessToken() : null;
        const created = await createMarketplaceDraft(input, token);
        setMarketplaces((prev) => [created, ...prev]);
        if (txResult.mocked) {
          toast.success(
            `Mercado "${created.name}" creado en modo vista previa.`,
          );
        }
        return created;
      } catch {
        toast.error("No se pudo crear el mercado.");
        return null;
      } finally {
        setSubmitting(false);
      }
    },
    [getAccessToken, initMarketplace, isAuthenticated],
  );

  const registerRole = useCallback(
    async (pda: string, role: "client" | "provider") => {
      if (isAddress(pda)) {
        const res = await initRole({
          marketplacePda: address(pda),
          role,
        });
        if (!res.status) return;
      } else {
        toast.info("Rol activado en modo vista previa.");
      }

      setMarketplaces((prev) =>
        prev.map((item) =>
          item.pda === pda
            ? {
                ...item,
                clientRegistered:
                  role === "client" ? true : item.clientRegistered,
                providerRegistered:
                  role === "provider" ? true : item.providerRegistered,
              }
            : item,
        ),
      );
    },
    [initRole],
  );

  return {
    marketplaces,
    loading,
    submitting: submitting || txCreating,
    createMarketplace,
    registerRole,
    reload: loadMarketplaces,
  };
}
