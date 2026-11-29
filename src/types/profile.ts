export interface ProfileRoleSummary {
  marketplaceName: string;
  marketplacePda: string;
  role: "Client" | "Provider";
  completedAgreements: number;
  score: number;
}

export interface SyncUserInput {
  name: string;
  email: string;
}

export interface AttestationResult {
  isVerified: boolean;
  attestation: string;
}
