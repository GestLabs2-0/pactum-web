export function LandingHeroDiagram() {
  return (
    <div className="flex flex-col justify-center">
      <div
        className="mx-auto w-full max-w-[380px] rounded-[10px] p-4"
        style={{ background: "#C2EFEB" }}
      >
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-[14px] font-medium">Informe de hallazgos</span>
          <span className="tnum text-[14px]">1.200,00 USDC</span>
        </div>
        <div className="mt-1 flex items-center justify-between gap-3 text-[14px] text-[#331E36]/70">
          <span>Presentado 26 nov 2026</span>
          <span>Hito 2 de 3</span>
        </div>
      </div>

      <div
        className="mx-auto h-5 w-px"
        style={{ background: "rgba(51,30,54,0.22)" }}
      />
      <div className="relative h-4">
        <div
          className="absolute left-1/4 right-1/4 top-0 h-px"
          style={{ background: "rgba(51,30,54,0.22)" }}
        />
        <div
          className="absolute left-1/4 top-0 h-4 w-px"
          style={{ background: "rgba(51,30,54,0.22)" }}
        />
        <div
          className="absolute right-1/4 top-0 h-4 w-px"
          style={{ background: "rgba(51,30,54,0.22)" }}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-[10px] p-4" style={{ background: "#C2EFEB" }}>
          <div className="landing-display text-[15px] font-medium">
            Aprobación y liberación
          </div>
          <div className="font-mono mt-1.5 text-[14px] text-[#331E36]/75">
            approve_milestone
          </div>
          <div className="mt-2 text-[14px] leading-[22px]">
            1.200,00 USDC al proveedor
          </div>
          <div className="mt-1 text-[14px] leading-[22px] text-[#331E36]/65">
            Revisión de 7 días; luego claim_milestone.
          </div>
        </div>

        <div className="rounded-[10px] border border-[#331E36]/18 bg-[#F7FFF3] p-4">
          <div className="landing-display text-[15px] font-medium">Disputa</div>
          <div className="font-mono mt-1.5 text-[14px] text-[#331E36]/75">
            open_dispute
          </div>
          <div className="mt-2 text-[14px] leading-[22px]">
            Negociación P2P · 24 h
          </div>
          <div className="mt-1 text-[14px] leading-[22px] text-[#331E36]/65">
            Sin acuerdo: escalate_dispute.
          </div>
        </div>
      </div>
    </div>
  );
}
