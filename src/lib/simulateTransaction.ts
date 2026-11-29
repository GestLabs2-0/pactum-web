import type { Address, Base64EncodedWireTransaction } from "@solana/kit";

import {
  getPactumConfigErrorMessage,
  PACTUM_CONFIG_PROGRAM_ADDRESS,
} from "@GestLabs2-0/pactum-config";
import {
  getPactumCoreErrorMessage,
  PACTUM_CORE_PROGRAM_ADDRESS,
} from "@GestLabs2-0/pactum-core";
import {
  getPactumDisputesErrorMessage,
  PACTUM_DISPUTES_PROGRAM_ADDRESS,
} from "@GestLabs2-0/pactum-disputes";
import {
  getPactumEscrowErrorMessage,
  PACTUM_ESCROW_PROGRAM_ADDRESS,
} from "@GestLabs2-0/pactum-escrow";
import {
  getPactumTreasuryErrorMessage,
  PACTUM_TREASURY_PROGRAM_ADDRESS,
} from "@GestLabs2-0/pactum-treasury";
import type { SolanaRpcClient } from "@/types/network";
import type { SimulationResult } from "@/types/transaction";

const PROGRAM_ERROR_MAPPERS: Record<string, (code: never) => string> = {
  [PACTUM_CONFIG_PROGRAM_ADDRESS]: getPactumConfigErrorMessage,
  [PACTUM_CORE_PROGRAM_ADDRESS]: getPactumCoreErrorMessage,
  [PACTUM_ESCROW_PROGRAM_ADDRESS]: getPactumEscrowErrorMessage,
  [PACTUM_DISPUTES_PROGRAM_ADDRESS]: getPactumDisputesErrorMessage,
  [PACTUM_TREASURY_PROGRAM_ADDRESS]: getPactumTreasuryErrorMessage,
};

function decodeCustomProgramError(
  code: number,
  programAddress?: Address,
): string | undefined {
  if (programAddress && programAddress in PROGRAM_ERROR_MAPPERS) {
    const msg = PROGRAM_ERROR_MAPPERS[programAddress](code as never);
    if (msg) return msg;
  }
  for (const mapper of Object.values(PROGRAM_ERROR_MAPPERS)) {
    try {
      const msg = mapper(code as never);
      if (msg) return msg;
    } catch {
      // Ignore out-of-range error codes for other programs
    }
  }
  return undefined;
}

export const DEFAULT_SIMULATION_ERROR =
  "No pudimos validar tu transacción on-chain. Inténtalo de nuevo.";

const TRANSACTION_ERROR_MESSAGES: Record<string, string> = {
  BlockhashNotFound:
    "La transacción expiró. Prepara la operación nuevamente e inténtalo.",
  SignatureFailure: "La transacción no pudo validar las firmas requeridas.",
  InsufficientFundsForFee:
    "No tienes suficiente saldo SOL para cubrir la tarifa de red.",
  AccountInUse: "Una cuenta de la transacción está en uso. Inténtalo de nuevo.",
  AccountNotFound: "Una cuenta requerida por la transacción no existe.",
};

const INSTRUCTION_ERROR_MESSAGES: Record<string, string> = {
  AccountNotInitialized: "Una cuenta requerida aún no está inicializada.",
  InsufficientFunds: "La operación requiere más fondos de los disponibles.",
  ArithmeticOverflow: "La operación excedió los límites numéricos on-chain.",
  IncorrectProgramId: "El programa de una instrucción no es el esperado.",
  InvalidInstructionData:
    "Los datos de una instrucción no son válidos para el programa.",
  MissingRequiredSignature: "Falta una firma requerida por la transacción.",
};

function parseSimulationError(
  err: unknown,
  logs?: readonly string[] | null,
  programAddresses?: readonly Address[],
): { code?: string; message: string; logs?: string[] } {
  const logList = logs ? [...logs] : undefined;

  if (typeof err === "string" && err in TRANSACTION_ERROR_MESSAGES) {
    return {
      code: err,
      message: TRANSACTION_ERROR_MESSAGES[err],
      logs: logList,
    };
  }

  if (err && typeof err === "object" && "InstructionError" in err) {
    const [ixIndex, detail] = (err as { InstructionError: [number, unknown] })
      .InstructionError;
    if (typeof detail === "string" && detail in INSTRUCTION_ERROR_MESSAGES) {
      return {
        code: detail,
        message: INSTRUCTION_ERROR_MESSAGES[detail],
        logs: logList,
      };
    }
    if (detail && typeof detail === "object" && "Custom" in detail) {
      const customCode = Number((detail as { Custom: number | bigint }).Custom);
      const decoded = decodeCustomProgramError(
        customCode,
        programAddresses?.[ixIndex],
      );
      if (decoded) {
        return {
          code: String(customCode),
          message: decoded,
          logs: logList,
        };
      }
    }
  }

  if (logList) {
    for (const line of logList) {
      const match = line.match(/Error Code:\s*([A-Za-z0-9_]+)/);
      if (match) {
        return {
          code: match[1],
          message: `Error del programa (${match[1]}). Verifica los datos e inténtalo de nuevo.`,
          logs: logList,
        };
      }
    }
  }

  return { message: DEFAULT_SIMULATION_ERROR, logs: logList };
}

export async function simulateWireTransaction(
  rpc: SolanaRpcClient,
  wireBase64: Base64EncodedWireTransaction,
  programAddresses?: readonly Address[],
): Promise<SimulationResult> {
  try {
    const response = await rpc
      .simulateTransaction(wireBase64, {
        encoding: "base64",
        sigVerify: false,
      })
      .send();

    if (response.value.err) {
      return {
        ok: false,
        error: parseSimulationError(
          response.value.err,
          response.value.logs,
          programAddresses,
        ),
      };
    }

    return { ok: true };
  } catch (error) {
    console.error("Simulation RPC error:", error);
    return {
      ok: false,
      error: { message: DEFAULT_SIMULATION_ERROR },
    };
  }
}
