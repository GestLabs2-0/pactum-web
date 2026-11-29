"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";

import { useWalletContext } from "@/hooks/useWallet";
import { usersApi } from "@/lib/api/UsersApiCalls";
import type { ProfileRoleSummary, SyncUserInput } from "@/types/profile";

export function useProfile() {
  const {
    userWallet,
    isAuthenticated,
    login,
    userBackend,
    isLoadingUser,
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
        const result = await usersApi.sync({
          name: input.name,
          email: input.email,
          walletAddress: userWallet ?? undefined,
        });

        if (!result.status || !result.data) {
          const msg = Array.isArray(result.message)
            ? result.message.join(", ")
            : result.message || "No se pudo guardar el perfil.";
          toast.error(msg);
          return;
        }

        setName(result.data.name ?? input.name);
        setEmail(result.data.email ?? input.email);
        if (isAuthenticated) await refetchUser();
        toast.success("Perfil actualizado correctamente.");
      } finally {
        setSaving(false);
      }
    },
    [isAuthenticated, refetchUser, userWallet],
  );

  const handleIssueAttestation = useCallback(async () => {
    setAttesting(true);
    try {
      const result = await usersApi.issueAttestation();

      if (!result.status || !result.data) {
        const msg = Array.isArray(result.message)
          ? result.message.join(", ")
          : result.message || "No se pudo emitir el attestation.";
        toast.error(msg);
        return;
      }

      setIsVerified(result.data.isVerified);
      setAttestation(result.data.attestation);
      if (isAuthenticated) await refetchUser();
      toast.success("Attestation SAS emitido para pruebas.");
    } finally {
      setAttesting(false);
    }
  }, [isAuthenticated, refetchUser]);

  const roles: ProfileRoleSummary[] = [];

  return {
    userWallet,
    isAuthenticated,
    isLoading: isLoadingUser,
    login,
    name,
    email,
    isVerified,
    attestation,
    userMainAcc: userBackend?.userMainAcc ?? null,
    roles,
    saving,
    attesting,
    handleSync,
    handleIssueAttestation,
  };
}
