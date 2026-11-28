"use client";

import type { Address } from "@solana/kit";
import { toast } from "react-toastify";

import { useNetwork } from "@/hooks/useNetwork";

interface ProfileIdentityCardProps {
  userWallet: Address | null;
  isAuthenticated: boolean;
  isVerified: boolean;
  attestation: string | null;
  userMainAcc: string | null;
  attesting: boolean;
  onLogin: () => void;
  onIssueAttestation: () => Promise<void>;
}

export function ProfileIdentityCard({
  userWallet,
  isAuthenticated,
  isVerified,
  attestation,
  userMainAcc,
  attesting,
  onLogin,
  onIssueAttestation,
}: ProfileIdentityCardProps) {
  const { explorerUrl } = useNetwork();

  const handleCopyWallet = async () => {
    if (!userWallet) return;
    await navigator.clipboard.writeText(userWallet);
    toast.success("Dirección Solana copiada.");
  };

  return (
    <section className="bg-white border border-[#E3E8EE] rounded-2xl p-6 space-y-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="font-mono text-[11px] font-semibold text-[#4F46E5] uppercase">
            Wallet y verificación SAS
          </span>
          <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#0F172A] mt-0.5">
            Identidad on-chain
          </h2>
        </div>

        <span
          className={`font-mono text-[11px] font-semibold px-2.5 py-1 rounded-full border ${
            isVerified
              ? "text-[#059669] bg-[#ECFDF5] border-[#A7F3D0]"
              : "text-[#B45309] bg-[#FEF3C7] border-[#FDE68A]"
          }`}
        >
          {isVerified ? "Verificado (SAS)" : "Sin verificación"}
        </span>
      </div>

      <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-2">
        <div className="font-mono text-[11px] text-[#64748B]">
          WALLET SOLANA (PRIVY)
        </div>
        {userWallet ? (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs text-[#0F172A] break-all">
              {userWallet}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => void handleCopyWallet()}
                className="font-mono text-xs text-[#4F46E5] hover:underline cursor-pointer"
              >
                Copiar
              </button>
              <a
                href={explorerUrl(`/address/${userWallet}`)}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-xs text-[#475569] hover:text-[#0F172A]"
              >
                Explorer ↗
              </a>
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-[#64748B]">
              {isAuthenticated
                ? "Generando wallet embebida…"
                : "Conecta tu cuenta para crear tu wallet Solana embebida."}
            </span>
            {!isAuthenticated && (
              <button
                type="button"
                onClick={onLogin}
                className="bg-[#4F46E5] hover:bg-[#4338CA] text-white text-xs font-semibold px-3.5 py-1.5 rounded-lg cursor-pointer"
              >
                Conectar con Privy
              </button>
            )}
          </div>
        )}
      </div>

      {attestation && (
        <div className="rounded-xl bg-[#ECFDF5]/60 border border-[#A7F3D0] p-4 space-y-1">
          <div className="font-mono text-[11px] text-[#059669] font-semibold">
            ATTESTATION HASH (SOLANA ATTESTATION SERVICE)
          </div>
          <div className="font-mono text-xs text-[#0F172A] break-all">
            {attestation}
          </div>
        </div>
      )}

      {userMainAcc && (
        <div className="font-mono text-xs text-[#64748B] break-all">
          UserMainAcc: {userMainAcc}
        </div>
      )}

      <div className="pt-2 border-t border-[#F1F5F9] flex justify-end">
        <button
          type="button"
          disabled={attesting}
          onClick={() => void onIssueAttestation()}
          className="bg-[#0F172A] hover:bg-[#1E293B] disabled:opacity-60 text-white text-xs font-semibold px-4 py-2.5 rounded-lg cursor-pointer"
        >
          {attesting ? "Emitiendo…" : "Emitir Attestation (Testing)"}
        </button>
      </div>
    </section>
  );
}
