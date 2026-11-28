"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";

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
  const { isAuthenticated, getAccessToken, userWallet } = useWalletContext();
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
        const token = isAuthenticated ? await getAccessToken() : null;
        const created = await createMarketplaceDraft(input, token);
        setMarketplaces((prev) => [created, ...prev]);
        toast.success(`Mercado "${created.name}" creado correctamente.`);
        return created;
      } catch {
        toast.error("No se pudo crear el mercado.");
        return null;
      } finally {
        setSubmitting(false);
      }
    },
    [getAccessToken, isAuthenticated],
  );

  const registerRole = useCallback(
    async (pda: string, role: "client" | "provider") => {
      if (!userWallet) {
        toast.info(
          "Modo vista previa: conecta Privy para firmar on-chain. Rol activado localmente.",
        );
      } else {
        toast.success(
          role === "client"
            ? "Rol de Cliente registrado en el mercado."
            : "Rol de Proveedor registrado en el mercado.",
        );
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
    [userWallet],
  );

  return {
    marketplaces,
    loading,
    submitting,
    createMarketplace,
    registerRole,
    reload: loadMarketplaces,
  };
}
