import { API_URL } from "@/shared/constants";
import type { CreateOfferInput, OfferItem } from "@/types/offer";

export function buildFallbackOffers(marketplacePda: string): OfferItem[] {
  return [
    {
      pda: "Offer1a2b3c4d5e6f7g8h9i0jPactumDemo",
      marketplacePda,
      providerWallet: "7xKX…gAsU",
      metadata: {
        title: "Auditoría técnica de programa Anchor + reporte",
        summary:
          "Revisión línea por línea de instrucciones, PDAs, validaciones de signer y riesgos de reentrancia.",
        category: "Seguridad",
        deliverables: [
          "Informe PDF de hallazgos",
          "Parches sugeridos con tests",
        ],
      },
      basePriceUsdc: 1200,
      providerBondUsdc: 150,
      requiredClientBondUsdc: 0,
      approvalWindowSecs: 86400,
      providerScore: 4.9,
      providerReviews: 14,
    },
    {
      pda: "Offer9z8y7x6w5v4u3t2s1r0qPactumDemo",
      marketplacePda,
      providerWallet: "9mPq…QrSt",
      metadata: {
        title: "Diseño UI/UX completo para dApp en Solana",
        summary:
          "Sistema de componentes en Figma + prototipo interactivo listo para desarrollo en Next.js.",
        category: "Diseño",
        deliverables: ["Archivo Figma con tokens", "Prototipo navegable"],
      },
      basePriceUsdc: 650,
      providerBondUsdc: 75,
      requiredClientBondUsdc: 50,
      approvalWindowSecs: 172800,
      providerScore: 4.8,
      providerReviews: 9,
    },
  ];
}

export async function fetchOffersByMarketplace(
  marketplacePda: string,
): Promise<OfferItem[]> {
  try {
    const res = await fetch(
      `${API_URL}/offers?marketplacePda=${encodeURIComponent(marketplacePda)}`,
      { cache: "no-store" },
    );
    if (!res.ok) return buildFallbackOffers(marketplacePda);
    const data = (await res.json()) as OfferItem[];
    return Array.isArray(data) && data.length > 0
      ? data
      : buildFallbackOffers(marketplacePda);
  } catch {
    return buildFallbackOffers(marketplacePda);
  }
}

export async function createOfferDraft(
  input: CreateOfferInput,
  providerWallet: string,
  token: string | null,
): Promise<OfferItem> {
  const deliverables = input.deliverablesText
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  if (token) {
    try {
      const res = await fetch(`${API_URL}/offers/draft`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ ...input, deliverables }),
      });
      if (res.ok) {
        return (await res.json()) as OfferItem;
      }
    } catch {
      // Fallback to local sandbox offer when backend is offline.
    }
  }

  return {
    pda: `Of${Math.random().toString(36).slice(2, 10).toUpperCase()}8xPactumDemo`,
    marketplacePda: input.marketplacePda,
    providerWallet,
    metadata: {
      title: input.title,
      summary: input.summary,
      category: input.category,
      deliverables:
        deliverables.length > 0 ? deliverables : ["Entregable principal"],
    },
    basePriceUsdc: input.basePriceUsdc,
    providerBondUsdc: input.providerBondUsdc,
    requiredClientBondUsdc: input.requiredClientBondUsdc,
    approvalWindowSecs: input.approvalWindowSecs,
    providerScore: 5.0,
    providerReviews: 1,
  };
}
