import { IconShieldCheck } from "@tabler/icons-react";
import Link from "next/link";

const REPUTATION_FIELDS = [
  {
    field: "Reseña de contraparte",
    source: "reseña tras la liquidación",
    scope: "Por acuerdo",
    mono: false,
  },
  {
    field: "Resultado del acuerdo",
    source: "claim_milestone · settle",
    scope: "Por acuerdo",
    mono: true,
  },
  {
    field: "Ban local",
    source: "update_marketplace",
    scope: "Por marketplace",
    mono: true,
  },
  {
    field: "Stake de juez",
    source: "stake_judge",
    scope: "Por marketplace",
    mono: true,
  },
];

export function IdentityReputationSection() {
  return (
    <section className="border-t border-[#331E36]/15">
      <div className="mx-auto max-w-[1360px] px-5 py-16 lg:px-10 lg:py-20">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <h2 className="landing-display max-w-[640px] text-[30px] font-medium leading-[36px] tracking-[-0.015em] sm:text-[38px] sm:leading-[44px]">
            Identidad y reputación
          </h2>
          <p className="max-w-[380px] text-[15px] leading-[24px] text-[#331E36]/70">
            Roles: Cliente, Proveedor, Juez e Integrador.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="rounded-[16px] border border-[#331E36]/14 p-5">
              <div
                className="rounded-[10px] p-4"
                style={{ background: "#C2EFEB" }}
              >
                <div className="landing-display text-[16px] font-medium">
                  Perfil
                </div>
                <div className="mt-3 grid grid-cols-1 gap-2 text-[14px] sm:grid-cols-2">
                  <div>
                    <span className="text-[#331E36]/60">Roles</span>
                    <div className="font-medium">
                      Cliente · Proveedor · Juez · Integrador
                    </div>
                  </div>
                  <div>
                    <span className="text-[#331E36]/60">Autoridad</span>
                    <div className="font-mono">wallet</div>
                  </div>
                  <div>
                    <span className="text-[#331E36]/60">Bans locales</span>
                    <div className="font-medium">por marketplace</div>
                  </div>
                  <div>
                    <span className="text-[#331E36]/60">Vínculo SAS</span>
                    <div className="font-medium">activo</div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 py-2 pl-4">
                <span
                  className="h-8 w-px"
                  style={{ background: "rgba(51,30,54,0.25)" }}
                />
                <span className="font-mono text-[14px] text-[#331E36]/65">
                  link_sas_identity
                </span>
              </div>

              <div className="rounded-[10px] border border-[#331E36]/16 bg-[#F7FFF3] p-4">
                <div className="landing-display text-[16px] font-medium">
                  Attestation SAS
                </div>
                <div className="mt-3 grid grid-cols-1 gap-2 text-[14px] sm:grid-cols-2">
                  <div>
                    <span className="text-[#331E36]/60">Emisor</span>
                    <div className="font-medium">Didit / Sumsub</div>
                  </div>
                  <div>
                    <span className="text-[#331E36]/60">Contenido</span>
                    <div className="font-mono">hash del documento</div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 py-2 pl-4">
                <span
                  className="h-8 w-px"
                  style={{ background: "rgba(51,30,54,0.25)" }}
                />
                <span className="font-mono text-[14px] text-[#331E36]/65">
                  marketplace
                </span>
              </div>

              <div className="rounded-[10px] border border-[#331E36]/16 bg-[#F7FFF3] p-4">
                <div className="landing-display text-[16px] font-medium">
                  Marketplace
                </div>
                <div className="mt-3 grid grid-cols-1 gap-2 text-[14px] sm:grid-cols-2">
                  <div>
                    <span className="text-[#331E36]/60">Modo de disputa</span>
                    <div className="font-medium">
                      Jury · Integrator · Hybrid
                    </div>
                  </div>
                  <div>
                    <span className="text-[#331E36]/60">Integrator policy</span>
                    <div className="font-medium">
                      Permissionless · KYC allowlist
                    </div>
                  </div>
                  <div>
                    <span className="text-[#331E36]/60">Tarifas</span>
                    <div className="font-mono">
                      fee_bps · integrator_fee_bps
                    </div>
                  </div>
                  <div>
                    <span className="text-[#331E36]/60">Bans locales</span>
                    <div className="font-medium">Cliente · Proveedor</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <h3 className="landing-display text-[18px] font-medium">
              Campos de reputación
            </h3>
            <div className="mt-4">
              <div className="hidden gap-6 py-3 text-[14px] text-[#331E36]/60 sm:grid sm:grid-cols-[1fr_1fr_auto]">
                <div>Campo</div>
                <div>Origen</div>
                <div>Alcance</div>
              </div>

              {REPUTATION_FIELDS.map((row, idx) => (
                <div
                  key={row.field}
                  className="grid gap-2 py-4 sm:grid-cols-[1fr_1fr_auto] sm:items-center sm:gap-6"
                  style={{
                    borderTop: "1px solid rgba(51,30,54,0.12)",
                    borderBottom:
                      idx === REPUTATION_FIELDS.length - 1
                        ? "1px solid rgba(51,30,54,0.12)"
                        : undefined,
                  }}
                >
                  <div className="text-[15px] font-medium">{row.field}</div>
                  <div
                    className={`${row.mono ? "font-mono " : ""}text-[14px] text-[#331E36]/70`}
                  >
                    {row.source}
                  </div>
                  <div className="text-[14px] text-[#331E36]/70 sm:text-right">
                    {row.scope}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] text-[#331E36]/70">
              <span className="flex items-center gap-2">
                <IconShieldCheck size={16} />
                Identidad verificada por un emisor externo
              </span>
              <Link
                className="underline decoration-[#331E36]/30 underline-offset-4"
                href="/profile"
              >
                Ver perfil
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
