"use client";

import { usePrivy } from "@privy-io/react-auth";

export function AuthButton() {
  const { ready, authenticated, login, logout, user } = usePrivy();

  if (!ready) {
    return (
      <span className="bg-[#0F3D2E]/80 text-[#F7F6F2] font-semibold px-5 py-2.5 text-sm">
        Cargando…
      </span>
    );
  }

  if (authenticated) {
    const label =
      user?.email?.address ?? user?.wallet?.address?.slice(0, 6) ?? "Cuenta";
    return (
      <button
        type="button"
        onClick={logout}
        className="border border-[#0F3D2E] text-[#0F3D2E] hover:bg-[#0F3D2E] hover:text-[#F7F6F2] transition-colors font-mono text-xs px-4 py-2.5 cursor-pointer"
      >
        {label} · Salir
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={login}
      className="bg-[#0F3D2E] hover:bg-[#14523E] text-[#F7F6F2] font-semibold px-5 py-2.5 text-sm transition-colors cursor-pointer"
    >
      Publicar flete
    </button>
  );
}
