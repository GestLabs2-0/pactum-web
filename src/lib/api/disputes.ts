import { API_URL } from "@/shared/constants";
import type { DisputeCase } from "@/types/dispute";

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
