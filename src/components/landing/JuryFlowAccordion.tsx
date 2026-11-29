import { IconArrowRight, IconChevronDown } from "@tabler/icons-react";

const JURY_STEPS = [
  "Solicitud VRF",
  "JuryBoard · 5 jurados",
  "commit_vote",
  "reveal_vote",
  "tally_or_trigger_runoff",
  "settle_jury_board",
];

export function JuryFlowAccordion() {
  return (
    <details className="mt-8 border-t border-[#331E36]/15 pt-5">
      <summary className="flex items-center justify-between gap-4 text-[14px] font-medium">
        Detalle del jurado
        <IconChevronDown
          className="chev shrink-0 text-[#331E36]/60"
          size={16}
        />
      </summary>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        {JURY_STEPS.map((step, index) => (
          <div key={step} className="flex items-center gap-3">
            {index > 0 && (
              <IconArrowRight className="text-[#331E36]/40" size={16} />
            )}
            <span
              className="rounded-[8px] px-3 py-2 text-[14px]"
              style={{ background: "#C2EFEB" }}
            >
              {step}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-1 gap-3 text-[14px] leading-[22px] md:grid-cols-2">
        <p className="text-[#331E36]/70">
          Ronda 2 si el tally no alcanza consenso en la primera votación.
        </p>
        <p className="text-[#331E36]/70">
          Los jurados discrepantes se retiran del tablero y se aplica
          cpi_slash_stake desde pactum-treasury.
        </p>
      </div>
    </details>
  );
}
