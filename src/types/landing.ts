export interface ProtocolStep {
  step: string;
  title: string;
  description: string;
  routeLabel: string;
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
}
