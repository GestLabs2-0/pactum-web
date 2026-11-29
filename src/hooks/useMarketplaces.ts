"use client";

import { address, isAddress } from "@solana/kit";
import { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";

import {
  useInitMarketplace,
  useInitRole,
} from "@/hooks/contracts/useMarketplaceContracts";
import { useWalletContext } from "@/hooks/useWallet";
import { marketplacesApi } from "@/lib/api/MarketplacesApiCalls";
import type { ApiMarketplace } from "@/types/api";
import type { DisputeMode } from "@/types/console";
import type {
  CreateMarketplaceInput,
  MarketplaceItem,
} from "@/types/marketplace";

function mapApiMarketplace(item: ApiMarketplace): MarketplaceItem {
  const rawFee = Number(item.minJuryFee);
  return {
    pda: item.pda,
    name: item.name,
    disputeMode: item.disputeMode as DisputeMode,
    clientRequiresKyc: item.clientRequiresKyc,
    isActive: item.isActive,
    minJuryFeeUsdc: Number.isFinite(rawFee) ? rawFee / 1_000_000 : 0,
  };
}

export function useMarketplaces() {
  const { isAuthenticated } = useWalletContext();
  const { initMarketplace, loading: txCreating } = useInitMarketplace();
  const { initRole } = useInitRole();

  const [marketplaces, setMarketplaces] = useState<MarketplaceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const loadMarketplaces = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await marketplacesApi.list();
      if (!result.status || !result.data) {
        const msg = Array.isArray(result.message)
          ? result.message.join(", ")
          : result.message || "No se pudieron cargar los mercados.";
        setError(msg);
        setMarketplaces([]);
        toast.error(msg);
        return;
      }

      const items = result.data.map(mapApiMarketplace);
      if (isAuthenticated) {
        const enriched = await Promise.all(
          items.map(async (item) => {
            const rolesRes = await marketplacesApi.getMyRoles(item.pda);
            if (!rolesRes.status || !rolesRes.data) return item;
            return {
              ...item,
              clientRegistered: rolesRes.data.client !== null,
              providerRegistered: rolesRes.data.provider !== null,
            };
          }),
        );
        setMarketplaces(enriched);
        return;
      }
      setMarketplaces(items);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    void loadMarketplaces();
  }, [loadMarketplaces]);

  const createMarketplace = useCallback(
    async (input: CreateMarketplaceInput) => {
      setSubmitting(true);
      try {
        const txResult = await initMarketplace(input);
        if (!txResult.status) return null;

        const created: MarketplaceItem = {
          pda: `Mkt${Date.now()}`,
          name: input.name,
          disputeMode: input.disputeMode,
          clientRequiresKyc: input.clientRequiresKyc,
          isActive: true,
          minJuryFeeUsdc: input.minJuryFeeUsdc,
        };
        setMarketplaces((prev) => [created, ...prev]);
        if (txResult.mocked) {
          toast.success(
            `Mercado "${created.name}" creado en modo vista previa.`,
          );
        } else {
          void loadMarketplaces();
        }
        return created;
      } catch {
        toast.error("No se pudo crear el mercado.");
        return null;
      } finally {
        setSubmitting(false);
      }
    },
    [initMarketplace, loadMarketplaces],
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
    error,
    submitting: submitting || txCreating,
    createMarketplace,
    registerRole,
    reload: loadMarketplaces,
  };
}
