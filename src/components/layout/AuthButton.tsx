"use client";

import Link from "next/link";

import { useWalletContext } from "@/hooks/useWallet";
import { HAS_PRIVY } from "@/shared/constants";

export function AuthButton() {
  const { ready, isAuthenticated, login, logout, userWallet, userBackend } =
    useWalletContext();

  if (!HAS_PRIVY) {
    return (
      <Link
        href="/marketplaces"
        className="inline-flex h-9 items-center rounded-full bg-[#331E36] px-4 text-[14px] font-medium text-[#ECFEE8] transition-colors hover:bg-[#41337A]"
      >
        Explorar mercados
      </Link>
    );
  }

  if (!ready) {
    return (
      <span className="inline-flex h-8 items-center rounded-full bg-[#C2EFEB] px-3.5 font-mono text-xs font-medium text-[#331E36]">
        Cargando…
      </span>
    );
  }

  if (isAuthenticated) {
    const walletShort = userWallet
      ? `${userWallet.slice(0, 4)}…${userWallet.slice(-4)}`
      : "Cuenta";
    const label = userBackend?.name ?? userBackend?.email ?? walletShort;

    return (
      <div className="flex items-center gap-2">
        <Link
          href="/profile"
          className="rounded-full border border-[#331E36]/20 bg-[#F7FFF3] px-3.5 py-1.5 font-mono text-xs text-[#331E36] transition-colors hover:border-[#41337A]"
        >
          {label}
        </Link>
        <button
          type="button"
          onClick={() => void logout()}
          className="cursor-pointer px-2 py-1.5 text-xs font-medium text-[#331E36]/70 transition-colors hover:text-[#331E36]"
        >
          Salir
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={login}
      className="inline-flex h-9 cursor-pointer items-center rounded-full bg-[#331E36] px-4 text-[14px] font-medium text-[#ECFEE8] transition-colors hover:bg-[#41337A]"
    >
      Conectar cuenta
    </button>
  );
}
