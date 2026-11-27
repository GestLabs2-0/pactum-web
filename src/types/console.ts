export type DisputeMode = "ArbiterOnly" | "DecentralizedJury" | "Hybrid";

export type AgreementModality = "OneTime" | "Milestones" | "DateRange";

export type AgreementStatus =
  | "Proposed"
  | "Funded"
  | "Submitted"
  | "DisputedP2P"
  | "Completed";

export interface MarketplaceRecord {
  id: string;
  pda: string;
  name: string;
  disputeMode: DisputeMode;
  requiresIdentity: boolean;
}

export interface RoleProfile {
  role: "Provider" | "Client";
  name: string;
  pda: string;
  completedAgreements: number;
  reputationScore: string;
}

export interface AgreementRecord {
  id: string;
  pda: string;
  vaultPda: string;
  modality: AgreementModality;
  amountUsdc: number;
  providerBondUsdc: number;
  status: AgreementStatus;
}

export interface ConsoleEvent {
  id: string;
  timestamp: string;
  program: "pactum-core" | "pactum-escrow" | "pactum-disputes";
  message: string;
}

export interface ConsoleTemplate {
  id: string;
  label: string;
  marketplaceName: string;
  disputeMode: DisputeMode;
  requiresIdentity: boolean;
  providerName: string;
  clientName: string;
  modality: AgreementModality;
  amountUsdc: number;
  providerBondUsdc: number;
}
