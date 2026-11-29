"use client";

import { createNoopSigner } from "@solana/kit";
import { useEffect, useRef } from "react";

import {
  fetchMaybeUserMainAcc,
  getInitUserMainInstructionAsync,
} from "@GestLabs2-0/pactum-core";
import { useNetwork } from "@/hooks/useNetwork";
import { useSignAndSendTx } from "@/hooks/useSignAndSendTx";
import { useWalletContext } from "@/hooks/useWallet";
import { findUserMainPda } from "@/lib/solana/accounts";

export function UserMainInitializer() {
  const { isAuthenticated, userWallet, solanaWallet } = useWalletContext();
  const { rpc } = useNetwork();
  const { handleSignAndSend } = useSignAndSendTx();
  const attemptedWalletRef = useRef<string | null>(null);

  useEffect(() => {
    if (!isAuthenticated || !userWallet || !solanaWallet) {
      attemptedWalletRef.current = null;
      return;
    }
    if (attemptedWalletRef.current === userWallet) return;
    attemptedWalletRef.current = userWallet;

    let cancelled = false;

    async function ensureUserMain() {
      if (!userWallet) return;
      try {
        const [userMainPda] = await findUserMainPda({ authority: userWallet });
        const acc = await fetchMaybeUserMainAcc(rpc, userMainPda);
        if (acc.exists || cancelled) return;

        const signer = createNoopSigner(userWallet);
        const ix = await getInitUserMainInstructionAsync({
          userMain: userMainPda,
          authority: signer,
          payer: signer,
        });
        if (cancelled) return;
        await handleSignAndSend([ix]);
      } catch (error) {
        console.error("Error auto-initializing UserMainAcc:", error);
      }
    }

    void ensureUserMain();
    return () => {
      cancelled = true;
    };
  }, [handleSignAndSend, isAuthenticated, rpc, solanaWallet, userWallet]);

  return null;
}
