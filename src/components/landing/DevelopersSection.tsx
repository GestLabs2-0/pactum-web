import { DevelopersToolchainColumn } from "@/components/landing/DevelopersToolchainColumn";

const PROGRAMS = [
  {
    name: "pactum-config",
    desc: "GlobalConfig: fee_bps, usdc_mint, platform_vault y allowlist CPI.",
  },
  {
    name: "pactum-core",
    desc: "Marketplaces, ofertas, perfiles, attestations SAS y reputación.",
  },
  {
    name: "pactum-escrow",
    desc: "Hitos, reservas, bóvedas PDA, bonos y liquidación; cpi_freeze_agreement y cpi_settle_disputed_agreement.",
  },
  {
    name: "pactum-disputes",
    desc: "P2P, VRF de jurado, commit-reveal, tally y settle.",
  },
  {
    name: "pactum-treasury",
    desc: "Stake continuo de jueces en USDC y cpi_slash_stake.",
  },
];

export function DevelopersSection() {
  return (
    <section
      className="relative overflow-hidden"
      id="desarrolladores"
      style={{ background: "#331E36", color: "#ECFEE8" }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(236,254,232,0.05) 1px,transparent 1px),linear-gradient(90deg,rgba(236,254,232,0.05) 1px,transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[280px] w-[280px]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(236,254,232,0.22) 1px,transparent 1px)",
          backgroundSize: "6px 6px",
          WebkitMaskImage:
            "linear-gradient(to bottom left,#000,transparent 75%)",
          maskImage: "linear-gradient(to bottom left,#000,transparent 75%)",
        }}
      />

      <div className="relative mx-auto max-w-[1360px] px-5 py-20 lg:px-10 lg:py-[88px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="landing-display max-w-[560px] text-[30px] font-medium leading-[36px] tracking-[-0.015em] sm:text-[38px] sm:leading-[44px]">
              Cinco programas por CPI
            </h2>
            <p className="mt-3 max-w-[58ch] text-[15px] leading-[26px] text-[#ECFEE8]/70">
              config define los parámetros y la allowlist; core registra; escrow
              retiene; disputes resuelve; treasury asegura el stake.
            </p>

            <div className="mt-8">
              {PROGRAMS.map((program, idx) => (
                <div
                  key={program.name}
                  className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                  style={{
                    borderTop: "1px solid rgba(236,254,232,0.18)",
                    borderBottom:
                      idx === PROGRAMS.length - 1
                        ? "1px solid rgba(236,254,232,0.18)"
                        : undefined,
                  }}
                >
                  <div className="font-mono text-[15px]">{program.name}</div>
                  <div className="text-[14px] leading-[22px] text-[#ECFEE8]/70 sm:max-w-[62%] sm:text-right">
                    {program.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <DevelopersToolchainColumn />
        </div>
      </div>
    </section>
  );
}
