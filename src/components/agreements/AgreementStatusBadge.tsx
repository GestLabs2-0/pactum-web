import type { FixedAgreementStatus } from "@/types/agreement";

interface AgreementStatusBadgeProps {
  status: FixedAgreementStatus;
}

const STATUS_STYLES: Record<FixedAgreementStatus, string> = {
  Pending: "text-[#B45309] bg-[#FEF3C7] border-[#FDE68A]",
  Funded: "text-[#4F46E5] bg-[#EEF2FF] border-[#C7D2FE]",
  Submitted: "text-[#0369A1] bg-[#E0F2FE] border-[#BAE6FD]",
  Completed: "text-[#059669] bg-[#ECFDF5] border-[#A7F3D0]",
  Disputed: "text-[#DC2626] bg-[#FEE2E2] border-[#FECACA]",
  Cancelled: "text-[#64748B] bg-[#F1F5F9] border-[#E2E8F0]",
};

export function AgreementStatusBadge({ status }: AgreementStatusBadgeProps) {
  return (
    <span
      className={`font-mono text-[10px] font-semibold px-2.5 py-0.5 rounded-full border ${STATUS_STYLES[status]}`}
    >
      {status}
    </span>
  );
}
