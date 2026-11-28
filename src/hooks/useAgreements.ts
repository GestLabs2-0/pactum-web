"use client";

import { useCallback, useEffect, useState } from "react";

import { useWalletContext } from "@/hooks/useWallet";
import {
  FALLBACK_AGREEMENTS,
  fetchAgreementsByRole,
} from "@/lib/api/agreements";
import type { AgreementItem, AgreementUserRole } from "@/types/agreement";

export function useAgreements(role: AgreementUserRole) {
  const { isAuthenticated, getAccessToken } = useWalletContext();
  const [agreements, setAgreements] = useState<AgreementItem[]>(() =>
    FALLBACK_AGREEMENTS.filter((item) => item.role === role),
  );
  const [loading, setLoading] = useState(true);

  const loadAgreements = useCallback(async () => {
    setLoading(true);
    try {
      const token = isAuthenticated ? await getAccessToken() : null;
      const items = await fetchAgreementsByRole(role, token);
      setAgreements(items);
    } finally {
      setLoading(false);
    }
  }, [getAccessToken, isAuthenticated, role]);

  useEffect(() => {
    void loadAgreements();
  }, [loadAgreements]);

  return { agreements, loading, reload: loadAgreements };
}
