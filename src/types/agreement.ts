export type FixedAgreementStatus =
  | "Pending"
  | "Funded"
  | "Submitted"
  | "Completed"
  | "Disputed"
  | "Cancelled";

export type AgreementUserRole = "client" | "provider";

export interface DeliverableNote {
  summary: string;
  url: string;
  deliverableHash: string;
}

export interface AgreementItem {
  pda: string;
  vaultPda: string;
  offerTitle: string;
  counterpartyWallet: string;
  role: AgreementUserRole;
  totalAmountUsdc: number;
  providerBondUsdc: number;
  clientBondUsdc: number;
  status: FixedAgreementStatus;
  deliverable?: DeliverableNote;
  clientReviewed: boolean;
  providerReviewed: boolean;
}

export interface SubmitDeliverableInput {
  summary: string;
  url: string;
}

export interface SubmitReviewInput {
  rating: number;
  comment: string;
}
