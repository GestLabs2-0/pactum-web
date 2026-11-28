"use client";

import { ProfileEditForm } from "@/components/profile/ProfileEditForm";
import { ProfileIdentityCard } from "@/components/profile/ProfileIdentityCard";
import { ProfileRolesSummary } from "@/components/profile/ProfileRolesSummary";
import { useProfile } from "@/hooks/useProfile";

export function ProfileWorkspace() {
  const {
    userWallet,
    isAuthenticated,
    login,
    name,
    email,
    isVerified,
    attestation,
    userMainAcc,
    roles,
    saving,
    attesting,
    handleSync,
    handleIssueAttestation,
  } = useProfile();

  return (
    <div className="space-y-6">
      <ProfileIdentityCard
        userWallet={userWallet}
        isAuthenticated={isAuthenticated}
        isVerified={isVerified}
        attestation={attestation}
        userMainAcc={userMainAcc}
        attesting={attesting}
        onLogin={login}
        onIssueAttestation={handleIssueAttestation}
      />

      <ProfileEditForm
        initialName={name}
        initialEmail={email}
        saving={saving}
        onSave={handleSync}
      />

      <ProfileRolesSummary roles={roles} />
    </div>
  );
}
