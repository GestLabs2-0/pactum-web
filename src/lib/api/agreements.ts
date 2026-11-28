import { API_URL } from "@/shared/constants";
import type {
  AgreementItem,
  AgreementUserRole,
  SubmitDeliverableInput,
} from "@/types/agreement";

export const FALLBACK_AGREEMENTS: AgreementItem[] = [
  {
    pda: "Agr1xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
    vaultPda: "Vlt1xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
    offerTitle: "Auditoría técnica de programa Anchor + reporte",
    counterpartyWallet: "7xKX…gAsU",
    role: "client",
    totalAmountUsdc: 1200,
    providerBondUsdc: 150,
    clientBondUsdc: 0,
    status: "Submitted",
    deliverable: {
      summary:
        "Auditoría completa con 2 hallazgos medios resueltos y suite de pruebas.",
      url: "https://github.com/pactum-demo/audit-report",
      deliverableHash: "sha256:4a9b1e7c…f812",
    },
    clientReviewed: false,
    providerReviewed: false,
  },
  {
    pda: "Agr9mPqRs4TuvWxYz1234567890AbCdEfGhIjKlMnOpQrSt",
    vaultPda: "Vlt9mPqRs4TuvWxYz1234567890AbCdEfGhIjKlMnOpQrSt",
    offerTitle: "Diseño UI/UX completo para dApp en Solana",
    counterpartyWallet: "9mPq…QrSt",
    role: "provider",
    totalAmountUsdc: 650,
    providerBondUsdc: 75,
    clientBondUsdc: 50,
    status: "Pending",
    clientReviewed: false,
    providerReviewed: false,
  },
];

export async function fetchAgreementsByRole(
  role: AgreementUserRole,
  token: string | null,
): Promise<AgreementItem[]> {
  if (token) {
    try {
      const res = await fetch(`${API_URL}/agreements?role=${role}`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
      });
      if (res.ok) {
        const data = (await res.json()) as AgreementItem[];
        if (Array.isArray(data) && data.length > 0) return data;
      }
    } catch {
      // Fallback to demo agreements when backend is offline.
    }
  }
  return FALLBACK_AGREEMENTS.filter((item) => item.role === role);
}

export async function fetchAgreementByPda(
  pda: string,
  token: string | null,
): Promise<AgreementItem> {
  if (token) {
    try {
      const res = await fetch(`${API_URL}/agreements/${pda}`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
      });
      if (res.ok) {
        return (await res.json()) as AgreementItem;
      }
    } catch {
      // Fallback to demo agreement when backend is offline.
    }
  }

  return (
    FALLBACK_AGREEMENTS.find((item) => item.pda === pda) ??
    FALLBACK_AGREEMENTS[0]
  );
}

export async function postAgreementDeliverable(
  pda: string,
  input: SubmitDeliverableInput,
  token: string | null,
): Promise<string> {
  if (token) {
    try {
      const res = await fetch(`${API_URL}/agreements/${pda}/deliverable`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(input),
      });
      if (res.ok) {
        const data = (await res.json()) as { deliverableHash?: string };
        if (data.deliverableHash) return data.deliverableHash;
      }
    } catch {
      // Fallback hash when backend is offline.
    }
  }

  return `sha256:${Math.random().toString(16).slice(2, 10)}…demo`;
}
