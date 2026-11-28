"use client";

import type { Address, Instruction } from "@solana/kit";
import { useCallback, useState } from "react";
import { toast } from "react-toastify";

import { useSignAndSendTx } from "@/hooks/useSignAndSendTx";
import { useWalletContext } from "@/hooks/useWallet";
import type { ContractActionResult } from "@/types/contracts";

export function useContractTx() {
  const { userWallet } = useWalletContext();
  const { handleSignAndSend, loading: txLoading } = useSignAndSendTx();
  const [building, setBuilding] = useState(false);

  const execute = useCallback(
    async (
      buildInstructions: (wallet: Address) => Promise<Instruction[]>,
      successMessage: string,
    ): Promise<ContractActionResult> => {
      if (!userWallet) {
        toast.info("Modo mock: conecta Privy para firmar on-chain.");
        return { status: true, mocked: true };
      }

      setBuilding(true);
      try {
        const instructions = await buildInstructions(userWallet);
        if (instructions.length === 0) {
          toast.info(`${successMessage} (instrucción mock pendiente de SDK)`);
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
    [handleSignAndSend, userWallet],
  );

  return { execute, loading: building || txLoading };
}
