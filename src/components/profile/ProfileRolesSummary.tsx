import Link from "next/link";

import type { ProfileRoleSummary } from "@/types/profile";

interface ProfileRolesSummaryProps {
  roles: ProfileRoleSummary[];
}

export function ProfileRolesSummary({ roles }: ProfileRolesSummaryProps) {
  return (
    <section className="bg-[#F7FFF3] border border-[#331E36]/14 rounded-[20px] p-6 space-y-4">
      <div>
        <span className="font-mono text-[11px] font-medium text-[#41337A] uppercase">
          Reputación portable
        </span>
        <h2 className="landing-display text-lg font-medium text-[#331E36] mt-0.5">
          Roles activos por marketplace
        </h2>
      </div>

      <div className="space-y-3">
        {roles.map((item) => (
          <div
            key={`${item.marketplacePda}-${item.role}`}
            className="rounded-[12px] border border-[#331E36]/14 bg-[#ECFEE8] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="font-medium text-sm text-[#331E36]">
                  {item.marketplaceName}
                </span>
                <span className="font-mono text-[11px] font-medium text-[#331E36] bg-[#C2EFEB] px-2.5 py-0.5 rounded-full">
                  {item.role}
                </span>
              </div>
              <div className="font-mono tnum text-xs text-[#331E36]/65 mt-1">
                {item.completedAgreements} acuerdos completados · ★{" "}
                {item.score.toFixed(1)}
              </div>
            </div>

            <Link
              href={`/marketplaces/${item.marketplacePda}`}
              className="font-mono text-xs font-medium text-[#41337A] hover:underline"
            >
              Abrir mercado →
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
