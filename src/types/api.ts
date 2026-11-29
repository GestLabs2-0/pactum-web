export interface HealthResponse {
  status: string;
  data: string;
}

export interface SyncUserDto {
  email?: string;
  name?: string;
  walletAddress?: string;
}

export interface ApiUser {
  id: string;
  privyDid: string;
  email: string | null;
  name: string | null;
  walletAddress: string;
  isVerified: boolean;
  attestation: string | null;
  userMainAcc: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ApiMarketplaceRoleProfile {
  id: string;
  userId: string;
  marketplaceId: string;
  pda: string;
  authority: string;
  offerCount?: number;
  completedAgreements: number;
  cancelledAgreements: number;
  disputesWon: number;
  disputesLost: number;
  totalReviews: number;
  totalScore: number;
  isBanned: boolean;
}

export interface ApiUserProfile extends ApiUser {
  clientProfiles: ApiMarketplaceRoleProfile[];
  providerProfiles: ApiMarketplaceRoleProfile[];
}

export interface AttestationResponse {
  isVerified: boolean;
  attestation: string;
}

export interface MarketplaceQueryParams {
  activeOnly?: "true" | "false";
  limit?: number;
  offset?: number;
}

export interface ApiMarketplace {
  id: string;
  marketId: string;
  pda: string;
  name: string;
  committee: string;
  disputeMode: string;
  integratorPolicy: string;
  clientRequiresKyc: boolean;
  minJuryFee: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ApiMarketplaceDetail extends ApiMarketplace {
  providersCount: number;
  activeOffersCount: number;
}

export interface ApiMarketplaceRoles {
  client: ApiMarketplaceRoleProfile | null;
  provider: ApiMarketplaceRoleProfile | null;
}

export interface OfferMetadataDto {
  title: string;
  summary: string;
  category: string;
  deliverables: string[];
  tags: string[];
  imageUrl?: string;
}

export interface CreateOfferDraftDto {
  marketplacePda: string;
  basePrice: string;
  providerBond?: string;
  requiredClientBond?: string;
  approvalWindowSecs: number;
  metadata: OfferMetadataDto;
}

export interface ApiOfferDraft {
  draftId: string;
  metadata: OfferMetadataDto;
  status: "Draft";
}

export interface ListOffersQueryParams {
  marketplacePda: string;
  limit?: number;
  offset?: number;
}

export interface ApiOfferProviderSummary {
  id: string;
  authority: string;
  completedAgreements: number;
  ratingAvg: number;
}

export interface ApiOfferSummary {
  id: string;
  pda: string;
  offerId: number;
  pricingType: string;
  basePrice: string;
  providerBond: string;
  requiredClientBond: string;
  approvalWindowSecs: string;
  juryFee: string;
  metadata: OfferMetadataDto;
  status: string;
  provider: ApiOfferProviderSummary;
}

export interface ApiOfferDetail {
  id: string;
  pda: string;
  pricingType: string;
  basePrice: string;
  status: string;
  metadata: OfferMetadataDto;
  marketplace: ApiMarketplace;
  marketplaceProvider: ApiMarketplaceRoleProfile;
  recentReviews: ApiReview[];
}

export interface ListAgreementsQueryParams {
  role: "client" | "provider";
  limit?: number;
  offset?: number;
}

export interface ApiAgreementSummary {
  id: string;
  kind: "fixed" | "date_range";
  pda: string;
  vaultPda: string;
  totalAmount: string;
  status: string;
  offerTitle: string;
  counterpartyWallet: string;
  createdAt: string;
}

export interface ApiDeliverableNote {
  summary: string;
  url?: string;
}

export interface ApiAgreementDetail {
  kind: "fixed" | "date_range";
  id: string;
  pda: string;
  vaultPda: string;
  totalAmount: string;
  status: string;
  deliverableHash: string | null;
  deliverableNote: ApiDeliverableNote | null;
  clientReviewed: boolean;
  providerReviewed: boolean;
  offer: Partial<ApiOfferSummary>;
  marketplaceClient: Partial<ApiMarketplaceRoleProfile>;
  marketplaceProvider: Partial<ApiMarketplaceRoleProfile>;
}

export interface SubmitDeliverableDto {
  summary: string;
  url?: string;
}

export interface ApiDeliverableResult {
  deliverableHash: string;
  deliverableNote: ApiDeliverableNote;
}

export interface CreateReviewDto {
  rating: number;
  comment: string;
}

export interface ApiReview {
  id: string;
  agreementId: string;
  reviewerWallet: string;
  rating: number;
  comment: string;
  createdAt: string;
  updatedAt: string;
}
