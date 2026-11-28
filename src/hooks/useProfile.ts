"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";

import { useWalletContext } from "@/hooks/useWallet";
import { requestTestingAttestation, syncUserProfile } from "@/lib/api/profile";
import type { ProfileRoleSummary, SyncUserInput } from "@/types/profile";

const DEFAULT_ROLES: ProfileRoleSummary[] = [
  {
    marketplaceName: "Servicios Digitales & Diseño",
    marketplacePda: "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
    role: "Provider",
    completedAgreements: 3,
    score: 4.9,
  },
  {
    marketplaceName: "Logística & Carga Internacional",
    marketplacePda: "9mPqRs4TuvWxYz1234567890AbCdEfGhIjKlMnOpQrSt",
    role: "Client",
    completedAgreements: 1,
    score: 5.0,
  },
];

export function useProfile() {
  const {
    userWallet,
    isAuthenticated,
    login,
    getAccessToken,
    userBackend,
    refetchUser,
  } = useWalletContext();

  const [name, setName] = useState(userBackend?.name ?? "");
  const [email, setEmail] = useState(userBackend?.email ?? "");
  const [isVerified, setIsVerified] = useState(
    userBackend?.isVerified ?? false,
  );
  const [attestation, setAttestation] = useState<string | null>(
    userBackend?.attestation ?? null,
  );
  const [saving, setSaving] = useState(false);
  const [attesting, setAttesting] = useState(false);

  useEffect(() => {
    if (!userBackend) return;
    setName(userBackend.name ?? "");
    setEmail(userBackend.email ?? "");
    setIsVerified(userBackend.isVerified);
    setAttestation(userBackend.attestation);
  }, [userBackend]);

  const handleSync = useCallback(
    async (input: SyncUserInput) => {
      setSaving(true);
      try {
        const token = isAuthenticated ? await getAccessToken() : null;
        const updated = await syncUserProfile(input, token);
        setName(updated.name ?? input.name);
        setEmail(updated.email ?? input.email);
        if (isAuthenticated) await refetchUser();
        toast.success("Perfil actualizado correctamente.");
      } catch {
        toast.error("No se pudo guardar el perfil.");
      } finally {
        setSaving(false);
      }
    },
    [getAccessToken, isAuthenticated, refetchUser],
  );

  const handleIssueAttestation = useCallback(async () => {
    setAttesting(true);
    try {
      const token = isAuthenticated ? await getAccessToken() : null;
      const result = await requestTestingAttestation(token);
      setIsVerified(result.isVerified);
      setAttestation(result.attestation);
      if (isAuthenticated) await refetchUser();
      toast.success("Attestation SAS emitido para pruebas.");
    } catch {
      toast.error("No se pudo emitir el attestation.");
    } finally {
      setAttesting(false);
    }
  }, [getAccessToken, isAuthenticated, refetchUser]);

  return {
    userWallet,
    isAuthenticated,
    login,
    name,
    email,
    isVerified,
    attestation,
    userMainAcc: userBackend?.userMainAcc ?? null,
    roles: DEFAULT_ROLES,
    saving,
    attesting,
    handleSync,
    handleIssueAttestation,
  };
}
