"use client";

import { useState } from "react";

import { JuryFlowAccordion } from "@/components/landing/JuryFlowAccordion";

const BRANCH_LABELS = ["Integrador", "Jurado descentralizado", "Híbrido"];

export function DisputesSection() {
  const [selectedBranch, setSelectedBranch] = useState(0);

  return (
    <section
      className="mx-auto max-w-[1360px] px-5 py-16 lg:px-10 lg:py-20"
      id="disputas"
    >
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <h2 className="landing-display max-w-[640px] text-[30px] font-medium leading-[36px] tracking-[-0.015em] sm:text-[38px] sm:leading-[44px]">
          Modos de resolución de disputa
        </h2>
        <p className="max-w-[380px] text-[15px] leading-[24px] text-[#331E36]/70">
          El marketplace define el modo: DecentralizedJury, IntegratorOnly o
          Hybrid.
        </p>
      </div>

      <div className="mt-10">
        <div
          className="mx-auto max-w-[560px] rounded-[10px] p-4"
          style={{ background: "#C2EFEB" }}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="landing-display text-[16px] font-medium">
              Disputa abierta
            </span>
            <span className="font-mono text-[14px]">
              open_dispute · link_evidence
            </span>
          </div>
          <div className="mt-2 flex flex-wrap items-baseline gap-x-6 gap-y-1 text-[14px]">
            <span>
              <span className="text-[#331E36]/60">Negociación P2P</span>{" "}
              <span className="tnum font-medium">24 h</span>
            </span>
            <span>
              <span className="text-[#331E36]/60">Escalado</span>{" "}
              escalate_dispute
            </span>
          </div>
        </div>

        <div
          className="mx-auto hidden h-6 w-px lg:block"
          style={{ background: "rgba(51,30,54,0.22)" }}
        />
        <div className="relative hidden h-5 lg:block">
          <div
            className="absolute left-[16.6%] right-[16.6%] top-0 h-px"
            style={{ background: "rgba(51,30,54,0.22)" }}
          />
          <div
            className="absolute left-[16.6%] top-0 h-5 w-px"
            style={{ background: "rgba(51,30,54,0.22)" }}
          />
          <div
            className="absolute left-1/2 top-0 h-5 w-px"
            style={{ background: "rgba(51,30,54,0.22)" }}
          />
          <div
            className="absolute right-[16.6%] top-0 h-5 w-px"
            style={{ background: "rgba(51,30,54,0.22)" }}
          />
        </div>

        <div
          aria-label="Modo de disputa"
          className="mt-6 flex flex-wrap gap-2 lg:hidden"
          role="tablist"
        >
          {BRANCH_LABELS.map((label, idx) => (
            <button
              key={label}
              aria-selected={selectedBranch === idx}
              className="h-9 cursor-pointer rounded-full px-3 text-[14px] font-medium transition-colors"
              onClick={() => setSelectedBranch(idx)}
              role="tab"
              style={
                selectedBranch === idx
                  ? { background: "#41337A", color: "#ECFEE8" }
                  : { background: "transparent", color: "#331E36" }
              }
              type="button"
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:mt-0 lg:grid-cols-3 lg:gap-8">
          <div className={selectedBranch === 0 ? "block" : "hidden lg:block"}>
            <h3 className="landing-display text-[19px] font-medium">
              Integrador
            </h3>
            <span
              className="mt-3 inline-flex h-7 items-center rounded-full px-3 text-[14px]"
              style={{ background: "#C2EFEB" }}
            >
              PendingIntegrator
            </span>
            <div className="mt-4 space-y-2.5 border-t border-[#331E36]/12 pt-4 text-[14px] leading-[22px]">
              <div className="font-mono">resolve_by_integrator</div>
              <p className="text-[#331E36]/70">
                El integrador designado por el mercado resuelve y firma la
                liquidación.
              </p>
              <p className="text-[#331E36]/70">
                fee_payout igual a integrator_fee_bps sobre el precio del
                acuerdo.
              </p>
              <p className="text-[#331E36]/70">
                jury_fee 0 cuando el mercado es IntegratorOnly.
              </p>
            </div>
          </div>

          <div className={selectedBranch === 1 ? "block" : "hidden lg:block"}>
            <h3 className="landing-display text-[19px] font-medium">
              Jurado descentralizado
            </h3>
            <span
              className="mt-3 inline-flex h-7 items-center rounded-full px-3 text-[14px]"
              style={{ background: "#C2EFEB" }}
            >
              VrfPending
            </span>
            <div className="mt-4 space-y-2.5 border-t border-[#331E36]/12 pt-4 text-[14px] leading-[22px]">
              <div className="font-mono">VRF → JuryBoard de 5 jurados</div>
              <p className="text-[#331E36]/70">
                Los jurados se seleccionan del stake disponible en el
                marketplace.
              </p>
              <p className="text-[#331E36]/70">
                commit_vote y reveal_vote dentro de la ventana del tablero.
              </p>
              <p className="text-[#331E36]/70">
                tally_or_trigger_runoff y settle_jury_board cierran el tablero.
              </p>
            </div>
          </div>

          <div className={selectedBranch === 2 ? "block" : "hidden lg:block"}>
            <h3 className="landing-display text-[19px] font-medium">Híbrido</h3>
            <span
              className="mt-3 inline-flex h-7 items-center rounded-full px-3 text-[14px]"
              style={{ background: "#C2EFEB" }}
            >
              VrfPending → fallback
            </span>
            <div className="mt-4 space-y-2.5 border-t border-[#331E36]/12 pt-4 text-[14px] leading-[22px]">
              <div className="font-mono">escalate_dispute → VrfPending</div>
              <p className="text-[#331E36]/70">
                Intenta el jurado descentralizado antes que cualquier respaldo.
              </p>
              <p className="text-[#331E36]/70">
                Si el jurado no se forma, el integrador resuelve en
                PendingIntegrator.
              </p>
              <p className="text-[#331E36]/70">
                fee_payout 0 en el respaldo: el jury_fee vuelve a las partes.
              </p>
            </div>
          </div>
        </div>

        <JuryFlowAccordion />
      </div>
    </section>
  );
}
