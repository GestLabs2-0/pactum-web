import { API_URL } from "@/shared/constants";
import type { AttestationResult, SyncUserInput } from "@/types/profile";
import type { UserBackendProfile } from "@/types/wallet";

export async function syncUserProfile(
  input: SyncUserInput,
  token: string | null,
): Promise<Partial<UserBackendProfile>> {
  if (token) {
    try {
      const res = await fetch(`${API_URL}/users/sync`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(input),
      });
      if (res.ok) {
        return (await res.json()) as UserBackendProfile;
      }
    } catch {
      // Fallback to local state when backend is offline.
    }
  }

  return {
    name: input.name,
    email: input.email,
  };
}

export async function requestTestingAttestation(
  token: string | null,
): Promise<AttestationResult> {
  if (token) {
    try {
      const res = await fetch(`${API_URL}/users/attestation`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        return (await res.json()) as AttestationResult;
      }
    } catch {
      // Fallback to local mock SAS attestation when backend is offline.
    }
  }

  const randomHex = Array.from({ length: 16 }, () =>
    Math.floor(Math.random() * 16).toString(16),
  ).join("");
  return {
    isVerified: true,
    attestation: `sas_mock_${randomHex}`,
  };
}
