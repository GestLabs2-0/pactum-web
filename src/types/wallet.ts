import type { ConnectedStandardSolanaWallet } from "@privy-io/react-auth/solana";
import type { Address } from "@solana/kit";

export interface UserBackendProfile {
  id: string;
  name: string | null;
  email: string | null;
  walletAddress: string;
  isVerified: boolean;
  attestation: string | null;
  userMainAcc: string | null;
}

export interface WalletContextProps {
  userWallet: Address | null;
  solanaWallet: ConnectedStandardSolanaWallet | null;
  isAuthenticated: boolean;
  ready: boolean;
  login: () => void;
  logout: () => Promise<void>;
  getAccessToken: () => Promise<string | null>;
  userBackend: UserBackendProfile | null;
  isLoadingUser: boolean;
  refetchUser: () => Promise<void>;
}
