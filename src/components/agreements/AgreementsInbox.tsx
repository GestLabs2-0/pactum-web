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
        className="inline-flex rounded-xl border border-[#CBD5E1] bg-white p-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={role === "client"}
          onClick={() => setRole("client")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
            role === "client"
              ? "bg-[#4F46E5] text-white"
              : "text-[#475569] hover:text-[#0F172A]"
          }`}
        >
          Como Cliente
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={role === "provider"}
          onClick={() => setRole("provider")}
          className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
            role === "provider"
              ? "bg-[#0F172A] text-white"
              : "text-[#475569] hover:text-[#0F172A]"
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
        <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-sm text-red-700">
          {error}
        </div>
      ) : agreements.length === 0 ? (
        <div className="bg-white border border-[#E3E8EE] rounded-2xl p-8 text-sm text-[#64748B]">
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
