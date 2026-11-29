export type RolePerspective = "provider" | "client" | "jury";

export interface RolePhase {
  step: string;
  title: string;
  actionSummary: string;
  onchainEffect: string;
  vaultState: string;
  actorAction: string;
}

export interface RoleFlowConfig {
  id: RolePerspective;
  label: string;
  headline: string;
  phases: RolePhase[];
}

export interface ProtocolStep {
  step: string;
  title: string;
  description: string;
  routeLabel: string;
  previewBadge: string;
  previewTitle: string;
  previewDetail: string;
  previewAmount: string;
}

export interface ProtocolGuarantee {
  tag: string;
  title: string;
  description: string;
}

export interface DisputeModeCard {
  mode: string;
  badge: string;
  title: string;
  description: string;
  bestFor: string;
  flowSteps: string[];
}

export interface IdentityPrivacyPillar {
  eyebrow: string;
  title: string;
  description: string;
}

export interface IntegratorBenefit {
  label: string;
  title: string;
  description: string;
}

export interface VerticalExample {
  tag: string;
  agreementType: string;
  title: string;
  description: string;
  exampleFlow: string;
}

export type AgreementTabKey = "hitos" | "fechas";

export interface LandingNavItem {
  label: string;
  href: string;
}

export interface DisputeBranchItem {
  id: string;
  step: string;
  title: string;
  summary: string;
  detail: string;
}
