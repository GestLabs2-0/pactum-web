import type { Instruction } from "@solana/kit";

export interface ParsedTransactionError {
  code?: string;
  message: string;
  logs?: string[];
}

export interface SimulationResult {
  ok: boolean;
  error?: ParsedTransactionError;
}

export interface SignAndSendTxResult {
  status: boolean;
  signature?: string;
  simulationFailed?: boolean;
  error?: unknown;
}

export type TxPayload = Instruction[] | Uint8Array;
