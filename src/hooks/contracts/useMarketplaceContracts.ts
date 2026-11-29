"use client";

import { useCallback } from "react";

import { useContractTx } from "@/hooks/contracts/useContractTx";
import {
  buildCloseOfferIx,
  buildCreateOfferIx,
  buildInitMarketplaceIx,
  buildInitRoleIx,
  buildUpdateOfferIx,
} from "@/lib/solana/pactumInstructions";
import type {
  CloseOfferParams,
  CreateOfferTxParams,
  InitMarketplaceParams,
  InitRoleParams,
  UpdateOfferParams,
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
        (wallet, rpc) => buildInitRoleIx(wallet, params, rpc),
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

export function useUpdateOfferTx() {
  const { execute, loading } = useContractTx();

  const updateOffer = useCallback(
    (params: UpdateOfferParams) =>
      execute(
        (wallet) => buildUpdateOfferIx(wallet, params),
        "Oferta actualizada on-chain.",
      ),
    [execute],
  );

  return { updateOffer, loading };
}

export function useCloseOfferTx() {
  const { execute, loading } = useContractTx();

  const closeOffer = useCallback(
    (params: CloseOfferParams) =>
      execute(
        (wallet) => buildCloseOfferIx(wallet, params),
        "Oferta cerrada on-chain.",
      ),
    [execute],
  );

  return { closeOffer, loading };
}
