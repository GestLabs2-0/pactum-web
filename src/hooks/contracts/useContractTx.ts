"use client";

import type { Address, Instruction } from "@solana/kit";
import { useCallback, useState } from "react";
import { toast } from "react-toastify";

import { useNetwork } from "@/hooks/useNetwork";
import { useSignAndSendTx } from "@/hooks/useSignAndSendTx";
import { useWalletContext } from "@/hooks/useWallet";
import type { ContractActionResult } from "@/types/contracts";
import type { SolanaRpcClient } from "@/types/network";

export function useContractTx() {
  const { userWallet } = useWalletContext();
  const { rpc } = useNetwork();
  const { handleSignAndSend, loading: txLoading } = useSignAndSendTx();
  const [building, setBuilding] = useState(false);

  const execute = useCallback(
    async (
      buildInstructions: (
        wallet: Address,
        rpc: SolanaRpcClient,
      ) => Promise<Instruction[]>,
      successMessage: string,
    ): Promise<ContractActionResult> => {
      if (!userWallet) {
        toast.info("Modo mock: conecta Privy para firmar on-chain.");
        return { status: true, mocked: true };
      }

      setBuilding(true);
      try {
        const instructions = await buildInstructions(userWallet, rpc);
        if (instructions.length === 0) {
          toast.info(`${successMessage} (faltan cuentas on-chain para firmar)`);
          return { status: true, mocked: true };
        }

        const result = await handleSignAndSend(instructions);
        if (result.status) {
          toast.success(successMessage);
        }
        return result;
      } catch (error) {
        console.error("Contract tx build error:", error);
        toast.error("No se pudo preparar la transacción.");
        return { status: false, error };
      } finally {
        setBuilding(false);
      }
    },
    [handleSignAndSend, rpc, userWallet],
  );

  return { execute, loading: building || txLoading };
}
