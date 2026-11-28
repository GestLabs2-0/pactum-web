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
        className="bg-[#4F46E5] hover:bg-[#4338CA] text-white font-semibold px-4 py-1.5 text-sm rounded-lg transition-colors"
      >
        Explorar mercados
      </Link>
    );
  }

  if (!ready) {
    return (
      <span className="bg-[#EEF2FF] text-[#4F46E5] font-mono text-xs font-semibold px-4 py-1.5 rounded-lg">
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
          className="border border-[#E3E8EE] hover:border-[#4F46E5] text-[#0F172A] font-mono text-xs px-3 py-1.5 rounded-lg transition-colors"
        >
          {label}
        </Link>
        <button
          type="button"
          onClick={() => void logout()}
          className="text-xs font-medium text-[#64748B] hover:text-[#0F172A] px-2 py-1.5 transition-colors cursor-pointer"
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
      className="bg-[#4F46E5] hover:bg-[#4338CA] text-white font-semibold px-4 py-1.5 text-sm rounded-lg transition-colors cursor-pointer"
    >
      Conectar con Privy
    </button>
  );
}
