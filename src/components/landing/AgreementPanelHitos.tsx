import { IconChevronDown, IconCornerDownRight } from "@tabler/icons-react";

const MILESTONE_STEPS = [
  { title: "Proponer", desc: "Hitos, precio y bonos de ambas partes." },
  {
    title: "Aceptar",
    desc: "El proveedor deposita su bono.",
    badgeLabel: "Bono del proveedor",
    badgeValue: "180,00 USDC",
  },
  {
    title: "Financiar",
    desc: "El cliente deposita el precio en la bóveda.",
    badgeLabel: "Retenido",
    badgeValue: "3.600,00 USDC",
  },
  { title: "Presentar hito", desc: "Entregable registrado con hash." },
  {
    title: "Aprobar hito",
    desc: "El cliente libera el importe del hito.",
    badgeLabel: "Liberado",
    badgeValue: "1.200,00 USDC",
  },
  {
    title: "Reclamar",
    desc: "Cobro si el cliente no responde en el plazo.",
    badgeLabel: "Plazo de revisión",
    badgeValue: "7 días",
  },
];

export function AgreementPanelHitos() {
  return (
    <div className="mt-10 fade-in" id="panel-hitos">
      <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-3 lg:grid-cols-6">
        {MILESTONE_STEPS.map((step) => (
          <div key={step.title}>
            <div className="flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ background: "#331E36" }}
              />
              <span
                className="h-px flex-1"
                style={{ background: "rgba(51,30,54,0.2)" }}
              />
            </div>
            <div className="landing-display mt-4 text-[16px] font-medium">
              {step.title}
            </div>
            <p className="mt-2 text-[14px] leading-[22px] text-[#331E36]/70">
              {step.desc}
            </p>
            {step.badgeLabel && (
              <div
                className="mt-3 rounded-[8px] px-3 py-2"
                style={{ background: "#C2EFEB" }}
              >
                <div className="text-[14px] text-[#331E36]/65">
                  {step.badgeLabel}
                </div>
                <div className="tnum text-[15px] font-medium">
                  {step.badgeValue}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#331E36]/15 pt-6 md:grid-cols-2">
        <div className="flex items-start gap-3 text-[14px] leading-[22px]">
          <IconCornerDownRight
            className="mt-0.5 shrink-0 text-[#331E36]/45"
            size={16}
          />
          <span>
            <span className="font-medium">Cancelar antes de financiar</span>{" "}
            <span className="text-[#331E36]/70">
              — devuelve los bonos a cada parte.
            </span>
          </span>
        </div>
        <div className="flex items-start gap-3 text-[14px] leading-[22px]">
          <IconCornerDownRight
            className="mt-0.5 shrink-0 text-[#331E36]/45"
            size={16}
          />
          <span>
            <span className="font-medium">Expirar sin aceptación</span>{" "}
            <span className="text-[#331E36]/70">
              — libera el precio y no retiene bono.
            </span>
          </span>
        </div>
      </div>

      <details className="mt-6 border-t border-[#331E36]/15 pt-5">
        <summary className="flex items-center justify-between gap-4 text-[14px] font-medium">
          Instrucciones y cuentas del acuerdo por hitos
          <IconChevronDown
            className="chev shrink-0 text-[#331E36]/60"
            size={16}
          />
        </summary>
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="font-mono text-[14px] leading-[24px] text-[#331E36]/75 md:col-span-8">
            create_fixed_agreement · propose_agreement ·
            provider_accept_agreement · fund_agreement · submit_milestone ·
            approve_milestone · claim_milestone · cancel_agreement ·
            expire_agreement
          </div>
          <div className="text-[14px] leading-[24px] text-[#331E36]/70 md:col-span-4">
            Cuentas: bóveda del acuerdo, bono del cliente, bono del proveedor,
            jury_fee, GlobalConfig.
          </div>
        </div>
      </details>
    </div>
  );
}
