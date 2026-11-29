"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";

import { agreementsApi } from "@/lib/api/AgreementsApiCalls";
import type {
  AgreementItem,
  AgreementUserRole,
  FixedAgreementStatus,
} from "@/types/agreement";
import type { ApiAgreementSummary } from "@/types/api";

function mapAgreementSummary(
  item: ApiAgreementSummary,
  role: AgreementUserRole,
): AgreementItem {
  const amount = Number(item.totalAmount);
  return {
    pda: item.pda,
    vaultPda: item.vaultPda,
    offerTitle: item.offerTitle,
    counterpartyWallet: item.counterpartyWallet,
    role,
    totalAmountUsdc: Number.isFinite(amount) ? amount / 1_000_000 : 0,
    providerBondUsdc: 0,
    clientBondUsdc: 0,
    status: item.status as FixedAgreementStatus,
    clientReviewed: false,
    providerReviewed: false,
  };
}

export function useAgreements(role: AgreementUserRole) {
  const [agreements, setAgreements] = useState<AgreementItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadAgreements = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await agreementsApi.list({ role });
      if (!result.status || !result.data) {
        const msg = Array.isArray(result.message)
          ? result.message.join(", ")
          : result.message || "No se pudieron cargar los acuerdos.";
        setError(msg);
        setAgreements([]);
        toast.error(msg);
        return;
      }

      setAgreements(result.data.map((item) => mapAgreementSummary(item, role)));
    } finally {
      setLoading(false);
    }
  }, [role]);

  useEffect(() => {
    void loadAgreements();
  }, [loadAgreements]);

  return { agreements, loading, error, reload: loadAgreements };
}
