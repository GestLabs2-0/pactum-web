"use client";

import { useState } from "react";

import { AgreementCard } from "@/components/agreements/AgreementCard";
import { AgreementCardSkeleton } from "@/components/agreements/AgreementCardSkeleton";
import { useAgreements } from "@/hooks/useAgreements";
import type { AgreementUserRole } from "@/types/agreement";

export function AgreementsInbox() {
  const [role, setRole] = useState<AgreementUserRole>("client");
  const { agreements, loading, error } = useAgreements(role);

  return (
    <div className="space-y-6">
      <div
        role="tablist"
        aria-label="Filtrar acuerdos por rol"
        className="inline-flex rounded-full border border-[#331E36]/15 bg-[#F7FFF3] p-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={role === "client"}
          onClick={() => setRole("client")}
          className={`px-4 py-2 rounded-full text-xs font-medium cursor-pointer transition-colors ${
            role === "client"
              ? "bg-[#41337A] text-[#ECFEE8]"
              : "text-[#331E36]/75 hover:text-[#331E36]"
          }`}
        >
          Como Cliente
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={role === "provider"}
          onClick={() => setRole("provider")}
          className={`px-4 py-2 rounded-full text-xs font-medium cursor-pointer transition-colors ${
            role === "provider"
              ? "bg-[#331E36] text-[#ECFEE8]"
              : "text-[#331E36]/75 hover:text-[#331E36]"
          }`}
        >
          Como Proveedor
        </button>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AgreementCardSkeleton />
          <AgreementCardSkeleton />
        </div>
      ) : error ? (
        <div className="bg-red-50 border border-red-200 rounded-[20px] p-8 text-sm text-red-700">
          {error}
        </div>
      ) : agreements.length === 0 ? (
        <div className="bg-[#F7FFF3] border border-[#331E36]/14 rounded-[20px] p-8 text-sm text-[#331E36]/65">
          Aún no tienes acuerdos en este rol.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {agreements.map((item) => (
            <AgreementCard key={item.pda} agreement={item} />
          ))}
        </div>
      )}
    </div>
  );
}
