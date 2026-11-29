"use client";

import { useSignTransaction } from "@privy-io/react-auth/solana";
import type { Base64EncodedWireTransaction, Instruction } from "@solana/kit";
import {
  appendTransactionMessageInstructions,
  compileTransaction,
  createTransactionMessage,
  getBase58Decoder,
  getTransactionEncoder,
  pipe,
  setTransactionMessageFeePayer,
  setTransactionMessageLifetimeUsingBlockhash,
} from "@solana/kit";
import { useCallback, useState } from "react";
import { toast } from "react-toastify";

import { useNetwork } from "@/hooks/useNetwork";
import { useWalletContext } from "@/hooks/useWallet";
import {
  DEFAULT_SIMULATION_ERROR,
  simulateWireTransaction,
} from "@/lib/simulateTransaction";
import type { SignAndSendTxResult, TxPayload } from "@/types/transaction";

function toBase64Wire(bytes: Uint8Array): Base64EncodedWireTransaction {
  let binary = "";
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary) as Base64EncodedWireTransaction;
}

export function useSignAndSendTx() {
  const { userWallet, solanaWallet } = useWalletContext();
  const { rpc } = useNetwork();
  const { signTransaction } = useSignTransaction();

  const [signature, setSignature] = useState("");
  const [loading, setLoading] = useState(false);

  const buildTransactionBytes = useCallback(
    async (instructions: Instruction[]): Promise<Uint8Array> => {
      if (!userWallet) {
        throw new Error("Wallet not connected");
      }

      const { value: latestBlockhash } = await rpc
        .getLatestBlockhash({ commitment: "confirmed" })
        .send();

      const message = pipe(
        createTransactionMessage({ version: 0 }),
        (tx) => setTransactionMessageFeePayer(userWallet, tx),
        (tx) =>
          setTransactionMessageLifetimeUsingBlockhash(latestBlockhash, tx),
        (tx) => appendTransactionMessageInstructions(instructions, tx),
      );

      const compiled = compileTransaction(message);
      return new Uint8Array(getTransactionEncoder().encode(compiled));
    },
    [rpc, userWallet],
  );

  const handleSignAndSend = useCallback(
    async (payload: TxPayload): Promise<SignAndSendTxResult> => {
      if (!userWallet || !solanaWallet) {
        toast.error("Conecta tu wallet para continuar.");
        return { status: false };
      }

      setLoading(true);
      try {
        const programAddresses =
          payload instanceof Uint8Array
            ? undefined
            : payload.map((ix) => ix.programAddress);
        const txBytes =
          payload instanceof Uint8Array
            ? payload
            : await buildTransactionBytes(payload);

        const simulation = await simulateWireTransaction(
          rpc,
          toBase64Wire(txBytes),
          programAddresses,
        );

        if (!simulation.ok) {
          toast.error(simulation.error?.message ?? DEFAULT_SIMULATION_ERROR);
          return {
            status: false,
            simulationFailed: true,
            error: simulation.error,
          };
        }

        const { signedTransaction } = await signTransaction({
          transaction: txBytes,
          wallet: solanaWallet,
        });

        const txSignature = await rpc
          .sendTransaction(toBase64Wire(signedTransaction), {
            skipPreflight: true,
            encoding: "base64",
          })
          .send();

        const sigString =
          typeof txSignature === "string"
            ? txSignature
            : getBase58Decoder().decode(signedTransaction);

        setSignature(sigString);
        return { status: true, signature: sigString, simulationFailed: false };
      } catch (error: unknown) {
        console.error("Transaction failed:", error);
        toast.error("No se pudo firmar o enviar la transacción.");
        return { status: false, error };
      } finally {
        setLoading(false);
      }
    },
    [buildTransactionBytes, rpc, signTransaction, solanaWallet, userWallet],
  );

  return { handleSignAndSend, buildTransactionBytes, signature, loading };
}
