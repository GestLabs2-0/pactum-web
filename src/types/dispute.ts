export type DisputeStage = "P2P" | "JuryPool" | "Resolved";

export interface DisputeMessage {
  id: string;
  senderRole: "client" | "provider" | "system";
  senderLabel: string;
  content: string;
  timestamp: string;
  isProposal?: boolean;
}

export interface DisputeCase {
  pda: string;
  agreementPda: string;
  offerTitle: string;
  stage: DisputeStage;
  lockedAmountUsdc: number;
  providerBondUsdc: number;
  reason: string;
  messages: DisputeMessage[];
}

export interface SendDisputeMessageInput {
  content: string;
  isProposal: boolean;
}
