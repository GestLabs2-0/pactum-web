"use client";

import { useCallback } from "react";

import { useContractTx } from "@/hooks/contracts/useContractTx";
import {
  buildCreateOfferIx,
  buildInitMarketplaceIx,
  buildInitRoleIx,
} from "@/lib/solana/pactumInstructions";
import type {
  CreateOfferTxParams,
  InitMarketplaceParams,
  InitRoleParams,
} from "@/types/contracts";

export function useInitMarketplace() {
  const { execute, loading } = useContractTx();

  const initMarketplace = useCallback(
    (params: InitMarketplaceParams) =>
      execute(
        (wallet) => buildInitMarketplaceIx(wallet, params),
        `Marketplace "${params.name}" inicializado.`,
      ),
    [execute],
  );

  return { initMarketplace, loading };
}

export function useInitRole() {
  const { execute, loading } = useContractTx();

  const initRole = useCallback(
    (params: InitRoleParams) =>
      execute(
        (wallet) => buildInitRoleIx(wallet, params),
        params.role === "client"
          ? "Perfil de Cliente registrado on-chain."
          : "Perfil de Proveedor registrado on-chain.",
      ),
    [execute],
  );

  return { initRole, loading };
}

export function useCreateOfferTx() {
  const { execute, loading } = useContractTx();

  const createOffer = useCallback(
    (params: CreateOfferTxParams) =>
      execute(
        (wallet, rpc) => buildCreateOfferIx(wallet, params, rpc),
        "Oferta registrada on-chain.",
      ),
    [execute],
  );

  return { createOffer, loading };
}
