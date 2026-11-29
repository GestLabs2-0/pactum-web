import Link from "next/link";

import { AgreementStatusBadge } from "@/components/agreements/AgreementStatusBadge";
import type { AgreementItem } from "@/types/agreement";

interface AgreementCardProps {
  agreement: AgreementItem;
}

export function AgreementCard({ agreement }: AgreementCardProps) {
  const shortPda = `${agreement.pda.slice(0, 6)}…${agreement.pda.slice(-4)}`;

  return (
    <article className="bg-[#F7FFF3] border border-[#331E36]/14 rounded-[20px] p-6 flex flex-col justify-between gap-4">
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] text-[#331E36]/65">
            PDA: {shortPda}
          </span>
          <AgreementStatusBadge status={agreement.status} />
        </div>

        <h3 className="landing-display text-lg font-medium text-[#331E36]">
          {agreement.offerTitle}
        </h3>

        <div className="font-mono text-xs text-[#331E36]/70">
          Contraparte: {agreement.counterpartyWallet}
        </div>
      </div>

      <div className="pt-4 border-t border-[#331E36]/12 flex items-center justify-between gap-3">
        <div>
          <span className="block font-mono text-[10px] text-[#331E36]/60">
            MONTO EN ESCROW
          </span>
          <span className="font-mono tnum text-sm font-medium text-[#331E36]">
            ${agreement.totalAmountUsdc} USDC
          </span>
        </div>

        <Link
          href={`/agreements/${agreement.pda}`}
          className="bg-[#331E36] hover:bg-[#41337A] text-[#ECFEE8] text-xs font-medium px-4 py-2 rounded-full transition-colors"
        >
          Ver detalle →
        </Link>
      </div>
    </article>
  );
}
