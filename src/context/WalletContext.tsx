"use client";

import { usePrivy } from "@privy-io/react-auth";
import { useCreateWallet, useWallets } from "@privy-io/react-auth/solana";
import { address, isAddress } from "@solana/kit";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { API_URL } from "@/shared/constants";
import type { UserBackendProfile, WalletContextProps } from "@/types/wallet";

const DEFAULT_WALLET_CONTEXT: WalletContextProps = {
  userWallet: null,
  solanaWallet: null,
  isAuthenticated: false,
  ready: false,
  login: () => {},
  logout: async () => {},
  getAccessToken: async () => null,
  userBackend: null,
  isLoadingUser: false,
  refetchUser: async () => {},
};

export const WalletContext = createContext<WalletContextProps>(
  DEFAULT_WALLET_CONTEXT,
);

export function FallbackWalletProvider({ children }: { children: ReactNode }) {
  return (
    <WalletContext.Provider value={{ ...DEFAULT_WALLET_CONTEXT, ready: true }}>
      {children}
    </WalletContext.Provider>
  );
}

export function WalletContextProvider({ children }: { children: ReactNode }) {
  const { ready, authenticated, login, logout, getAccessToken } = usePrivy();
  const { wallets, ready: walletsReady } = useWallets();
  const { createWallet } = useCreateWallet();
  const router = useRouter();

  const [userBackend, setUserBackend] = useState<UserBackendProfile | null>(
    null,
  );
  const [isLoadingUser, setIsLoadingUser] = useState(false);
  const creatingWalletRef = useRef(false);

  const solanaWallet = useMemo(() => wallets[0] ?? null, [wallets]);

  const userWallet = useMemo(() => {
    if (!solanaWallet?.address) return null;
    return isAddress(solanaWallet.address)
      ? address(solanaWallet.address)
      : null;
  }, [solanaWallet]);

  // Auto-provision an embedded Solana wallet when authenticated without one.
  useEffect(() => {
    if (!ready || !authenticated || !walletsReady) return;
    if (wallets.length > 0 || creatingWalletRef.current) return;

    creatingWalletRef.current = true;
    createWallet()
      .catch((error) => {
        console.error("Error auto-creating Solana wallet:", error);
      })
      .finally(() => {
        creatingWalletRef.current = false;
      });
  }, [ready, authenticated, walletsReady, wallets.length, createWallet]);

  const refetchUser = useCallback(async () => {
    if (!authenticated) {
      setUserBackend(null);
      setIsLoadingUser(false);
      return;
    }

    setIsLoadingUser(true);
    try {
      const token = await getAccessToken();
      if (!token) {
        setUserBackend(null);
        return;
      }
      const res = await fetch(`${API_URL}/users/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = (await res.json()) as UserBackendProfile;
        setUserBackend(data);
      } else {
        setUserBackend(null);
      }
    } catch (error) {
      console.error("Error fetching backend user profile:", error);
      setUserBackend(null);
    } finally {
      setIsLoadingUser(false);
    }
  }, [authenticated, getAccessToken]);

  useEffect(() => {
    void refetchUser();
  }, [refetchUser]);

  const handleLogout = useCallback(async () => {
    await logout();
    setUserBackend(null);
    router.push("/");
  }, [logout, router]);

  return (
    <WalletContext.Provider
      value={{
        userWallet,
        solanaWallet,
        isAuthenticated: authenticated,
        ready,
        login,
        logout: handleLogout,
        getAccessToken,
        userBackend,
        isLoadingUser,
        refetchUser,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
}
