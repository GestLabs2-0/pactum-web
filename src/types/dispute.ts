export type DisputeStage = "P2P" | "JuryPool" | "Resolved";

export type JuryVoteChoice = "client" | "provider";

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

export interface DecentralizedDisputeSummary {
  pda: string;
  marketplaceName: string;
  offerTitle: string;
  stage: DisputeStage;
  lockedAmountUsdc: number;
  juryFeeUsdc: number;
  votesClient: number;
  votesProvider: number;
  userVote?: JuryVoteChoice;
}

export interface JuryPoolStats {
  isRegistered: boolean;
  stakedUsdc: number;
  activeCases: number;
  earnedFeesUsdc: number;
}
