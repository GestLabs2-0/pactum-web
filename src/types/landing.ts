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
