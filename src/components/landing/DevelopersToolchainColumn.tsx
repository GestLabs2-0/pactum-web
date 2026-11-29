import { IconArrowRight, IconChevronDown } from "@tabler/icons-react";
import Link from "next/link";

import { PACTUM_CONFIG_PROGRAM_ADDRESS } from "@GestLabs2-0/pactum-config";
import { PACTUM_CORE_PROGRAM_ADDRESS } from "@GestLabs2-0/pactum-core";
import { PACTUM_DISPUTES_PROGRAM_ADDRESS } from "@GestLabs2-0/pactum-disputes";
import { PACTUM_ESCROW_PROGRAM_ADDRESS } from "@GestLabs2-0/pactum-escrow";
import { PACTUM_TREASURY_PROGRAM_ADDRESS } from "@GestLabs2-0/pactum-treasury";

const TOOLCHAIN_ROWS = [
  { label: "SDK", value: "@GestLabs2-0/pactum-* · v1.0.2" },
  { label: "IDL", value: "target/idl/*.json" },
  { label: "CLI", value: "initialize-contracts" },
  { label: "Pruebas", value: "LiteSVM · cargo test" },
  { label: "Toolchain", value: "Anchor 1.0.2 · Rust 1.94.0 · Node 24" },
];

const DEVNET_ADDRESSES = [
  { label: "config", address: PACTUM_CONFIG_PROGRAM_ADDRESS },
  { label: "core", address: PACTUM_CORE_PROGRAM_ADDRESS },
  { label: "escrow", address: PACTUM_ESCROW_PROGRAM_ADDRESS },
  { label: "disputes", address: PACTUM_DISPUTES_PROGRAM_ADDRESS },
  { label: "treasury", address: PACTUM_TREASURY_PROGRAM_ADDRESS },
];

export function DevelopersToolchainColumn() {
  return (
    <div className="lg:col-span-5">
      <h3 className="landing-display text-[18px] font-medium">
        SDK y toolchain
      </h3>

      <div className="mt-4">
        {TOOLCHAIN_ROWS.map((row, idx) => (
          <div
            key={row.label}
            className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
            style={{
              borderTop: "1px solid rgba(236,254,232,0.18)",
              borderBottom:
                idx === TOOLCHAIN_ROWS.length - 1
                  ? "1px solid rgba(236,254,232,0.18)"
                  : undefined,
            }}
          >
            <span className="text-[14px] text-[#ECFEE8]/60">{row.label}</span>
            <span className="font-mono text-[14px] sm:text-right">
              {row.value}
            </span>
          </div>
        ))}
      </div>

      <details className="mt-4">
        <summary className="flex items-center justify-between gap-4 py-2 text-[14px]">
          Direcciones devnet
          <IconChevronDown
            className="chev shrink-0 text-[#ECFEE8]/60"
            size={16}
          />
        </summary>
        <div className="mt-3 space-y-2.5">
          {DEVNET_ADDRESSES.map((item) => (
            <div
              key={item.label}
              className="flex flex-wrap items-baseline gap-x-3"
            >
              <span className="w-[128px] shrink-0 text-[14px] text-[#ECFEE8]/60">
                {item.label}
              </span>
              <span className="font-mono break-all text-[14px] text-[#ECFEE8]/85">
                {item.address}
              </span>
            </div>
          ))}
        </div>
      </details>

      <div className="mt-6 flex flex-wrap items-center gap-5">
        <Link
          className="inline-flex h-11 items-center gap-2 rounded-full px-5 text-[14px] font-medium"
          href="/marketplaces"
          style={{ background: "#ECFEE8", color: "#331E36" }}
        >
          Ver documentación
          <IconArrowRight size={15} />
        </Link>
        <a
          className="text-[14px] underline underline-offset-4"
          href="#desarrolladores"
          style={{ color: "#6EA4BF" }}
        >
          Repositorio
        </a>
      </div>
    </div>
  );
}
