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
    <section className="bg-[#F7FFF3] border border-[#331E36]/14 rounded-[20px] p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="font-mono text-[11px] font-medium text-[#41337A] uppercase">
            Wallet y verificación SAS
          </span>
          <h2 className="landing-display text-lg font-medium text-[#331E36] mt-0.5">
            Identidad on-chain
          </h2>
        </div>

        <span
          className={`font-mono text-[11px] font-medium px-3 py-1 rounded-full border ${
            isVerified
              ? "text-[#331E36] bg-[#C2EFEB] border-[#331E36]/15"
              : "text-[#331E36]/80 bg-[#ECFEE8] border-[#331E36]/20"
          }`}
        >
          {isVerified ? "Verificado (SAS)" : "Sin verificación"}
        </span>
      </div>

      <div className="rounded-[12px] bg-[#ECFEE8] border border-[#331E36]/14 p-4 space-y-2">
        <div className="font-mono text-[11px] text-[#331E36]/60">
          WALLET SOLANA (PRIVY)
        </div>
        {userWallet ? (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs text-[#331E36] break-all">
              {userWallet}
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => void handleCopyWallet()}
                className="font-mono text-xs text-[#41337A] hover:underline cursor-pointer"
              >
                Copiar
              </button>
              <a
                href={explorerUrl(`/address/${userWallet}`)}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-xs text-[#331E36]/70 hover:text-[#331E36]"
              >
                Explorer ↗
              </a>
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-[#331E36]/65">
              {isAuthenticated
                ? "Generando wallet embebida…"
                : "Conecta tu cuenta para crear tu wallet Solana embebida."}
            </span>
            {!isAuthenticated && (
              <button
                type="button"
                onClick={onLogin}
                className="bg-[#331E36] hover:bg-[#41337A] text-[#ECFEE8] text-xs font-medium px-4 py-1.5 rounded-full cursor-pointer"
              >
                Conectar con Privy
              </button>
            )}
          </div>
        )}
      </div>

      {attestation && (
        <div className="rounded-[12px] bg-[#C2EFEB]/65 border border-[#331E36]/14 p-4 space-y-1">
          <div className="font-mono text-[11px] text-[#331E36] font-medium">
            ATTESTATION HASH (SOLANA ATTESTATION SERVICE)
          </div>
          <div className="font-mono text-xs text-[#331E36] break-all">
            {attestation}
          </div>
        </div>
      )}

      {userMainAcc && (
        <div className="font-mono text-xs text-[#331E36]/65 break-all">
          UserMainAcc: {userMainAcc}
        </div>
      )}

      <div className="pt-3 border-t border-[#331E36]/12 flex justify-end">
        <button
          type="button"
          disabled={attesting}
          onClick={() => void onIssueAttestation()}
          className="bg-[#331E36] hover:bg-[#41337A] disabled:opacity-60 text-[#ECFEE8] text-xs font-medium px-5 py-2.5 rounded-full cursor-pointer"
        >
          {attesting ? "Emitiendo…" : "Emitir Attestation (Testing)"}
        </button>
      </div>
    </section>
  );
}
