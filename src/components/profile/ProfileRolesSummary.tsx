import Link from "next/link";

import type { ProfileRoleSummary } from "@/types/profile";

interface ProfileRolesSummaryProps {
  roles: ProfileRoleSummary[];
}

export function ProfileRolesSummary({ roles }: ProfileRolesSummaryProps) {
  return (
    <section className="bg-white border border-[#E3E8EE] rounded-2xl p-6 space-y-4 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
      <div>
        <span className="font-mono text-[11px] font-semibold text-[#4F46E5] uppercase">
          Reputación portable
        </span>
        <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#0F172A] mt-0.5">
          Roles activos por marketplace
        </h2>
      </div>

      <div className="space-y-3">
        {roles.map((item) => (
          <div
            key={`${item.marketplacePda}-${item.role}`}
            className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-sm text-[#0F172A]">
                  {item.marketplaceName}
                </span>
                <span className="font-mono text-[10px] font-semibold text-[#4F46E5] bg-[#EEF2FF] border border-[#C7D2FE] px-2 py-0.5 rounded">
                  {item.role}
                </span>
              </div>
              <div className="font-mono text-xs text-[#64748B] mt-1">
                {item.completedAgreements} acuerdos completados · ★{" "}
                {item.score.toFixed(1)}
              </div>
            </div>

            <Link
              href={`/marketplaces/${item.marketplacePda}`}
              className="font-mono text-xs font-semibold text-[#4F46E5] hover:underline"
            >
              Abrir mercado →
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
