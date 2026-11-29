import { API_URL } from "@/shared/constants";
import type { DecentralizedDisputeSummary, DisputeCase } from "@/types/dispute";

export const FALLBACK_DISPUTES_LIST: DecentralizedDisputeSummary[] = [
  {
    pda: "Agr1xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
    marketplaceName: "Auditoría & Desarrollo Solana",
    offerTitle: "Auditoría técnica de programa Anchor + reporte",
    stage: "JuryPool",
    lockedAmountUsdc: 1350,
    juryFeeUsdc: 25,
    votesClient: 1,
    votesProvider: 1,
  },
  {
    pda: "Agr9mPqRs4TuvWxYz1234567890AbCdEfGhIjKlMnOpQrSt",
    marketplaceName: "Logística & Carga Internacional",
    offerTitle: "Traslado de contenedor Puerto Cabello → Valencia",
    stage: "P2P",
    lockedAmountUsdc: 2800,
    juryFeeUsdc: 30,
    votesClient: 0,
    votesProvider: 0,
  },
  {
    pda: "Agr5kLmNoPqRsTuVwXyZ1234567890aBcDeFgHiJkLmNoPq",
    marketplaceName: "Servicios Digitales & Diseño",
    offerTitle: "Diseño UI/UX completo para dApp en Solana",
    stage: "Resolved",
    lockedAmountUsdc: 725,
    juryFeeUsdc: 15,
    votesClient: 0,
    votesProvider: 3,
    userVote: "provider",
  },
];

export function buildFallbackDispute(pda: string): DisputeCase {
  return {
    pda,
    agreementPda: pda,
    offerTitle: "Auditoría técnica de programa Anchor + reporte",
    stage: "P2P",
    lockedAmountUsdc: 1200,
    providerBondUsdc: 150,
    reason:
      "El cliente solicita revisión adicional sobre dos pruebas de integración antes de liberar el escrow.",
    messages: [
      {
        id: "msg-1",
        senderRole: "system",
        senderLabel: "Pactum Escrow",
        content:
          "Ventana de negociación directa P2P abierta por 24 horas. Los fondos permanecen bloqueados.",
        timestamp: "Hace 18 min",
      },
      {
        id: "msg-2",
        senderRole: "client",
        senderLabel: "Cliente",
        content:
          "Falta cubrir el escenario de cancelación anticipada en los tests.",
        timestamp: "Hace 12 min",
      },
      {
        id: "msg-3",
        senderRole: "provider",
        senderLabel: "Proveedor",
        content:
          "Propongo entregar ese test hoy y liberar el 100% del pago al validarlo.",
        timestamp: "Hace 5 min",
        isProposal: true,
      },
    ],
  };
}

export async function fetchDisputesList(
  token: string | null,
): Promise<DecentralizedDisputeSummary[]> {
  if (token) {
    try {
      const res = await fetch(`${API_URL}/disputes`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
      });
      if (res.ok) {
        const data = (await res.json()) as DecentralizedDisputeSummary[];
        if (Array.isArray(data) && data.length > 0) return data;
      }
    } catch {
      // Fallback to demo disputes when backend is offline.
    }
  }
  return FALLBACK_DISPUTES_LIST;
}

export async function fetchDisputeByPda(
  pda: string,
  token: string | null,
): Promise<DisputeCase> {
  if (token) {
    try {
      const res = await fetch(`${API_URL}/disputes/${pda}`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
      });
      if (res.ok) {
        return (await res.json()) as DisputeCase;
      }
    } catch {
      // Fallback to demo dispute when backend is offline.
    }
  }
  return buildFallbackDispute(pda);
}
