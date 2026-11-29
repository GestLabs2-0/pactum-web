import type { FixedAgreementStatus } from "@/types/agreement";

interface AgreementStatusBadgeProps {
  status: FixedAgreementStatus;
}

const STATUS_STYLES: Record<FixedAgreementStatus, string> = {
  Pending: "text-[#331E36] bg-[#ECFEE8] border-[#331E36]/20",
  Funded: "text-[#331E36] bg-[#C2EFEB] border-[#331E36]/15",
  Submitted: "text-[#ECFEE8] bg-[#41337A] border-[#41337A]",
  Completed: "text-[#331E36] bg-[#C2EFEB] border-[#331E36]/20",
  Disputed: "text-[#ECFEE8] bg-[#331E36] border-[#331E36]",
  Cancelled: "text-[#331E36]/60 bg-[#ECFEE8] border-[#331E36]/15",
};

export function AgreementStatusBadge({ status }: AgreementStatusBadgeProps) {
  return (
    <span
      className={`font-mono text-[11px] font-medium px-2.5 py-0.5 rounded-full border ${STATUS_STYLES[status]}`}
    >
      {status}
    </span>
  );
}
