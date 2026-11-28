import Link from "next/link";

import { AgreementStatusBadge } from "@/components/agreements/AgreementStatusBadge";
import type { AgreementItem } from "@/types/agreement";

interface AgreementCardProps {
  agreement: AgreementItem;
}

export function AgreementCard({ agreement }: AgreementCardProps) {
  const shortPda = `${agreement.pda.slice(0, 6)}…${agreement.pda.slice(-4)}`;

  return (
    <article className="bg-white border border-[#E3E8EE] rounded-2xl p-6 flex flex-col justify-between gap-4 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] text-[#64748B]">
            PDA: {shortPda}
          </span>
          <AgreementStatusBadge status={agreement.status} />
        </div>

        <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#0F172A]">
          {agreement.offerTitle}
        </h3>

        <div className="font-mono text-xs text-[#475569]">
          Contraparte: {agreement.counterpartyWallet}
        </div>
      </div>

      <div className="pt-4 border-t border-[#F1F5F9] flex items-center justify-between gap-3">
        <div>
          <span className="block font-mono text-[10px] text-[#64748B]">
            MONTO EN ESCROW
          </span>
          <span className="font-mono text-sm font-bold text-[#0F172A]">
            ${agreement.totalAmountUsdc} USDC
          </span>
        </div>

        <Link
          href={`/agreements/${agreement.pda}`}
          className="bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors"
        >
          Ver detalle →
        </Link>
      </div>
    </article>
  );
}
