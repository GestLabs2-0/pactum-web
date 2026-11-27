"use client";

import { useState } from "react";

import { AgreementForm } from "@/components/AgreementForm";
import { LedgerInspector } from "@/components/LedgerInspector";
import { MarketplaceForm } from "@/components/MarketplaceForm";
import { RolesForm } from "@/components/RolesForm";
import type {
  AgreementModality,
  AgreementRecord,
  AgreementStatus,
  ConsoleEvent,
  ConsoleTemplate,
  DisputeMode,
  MarketplaceRecord,
  RoleProfile,
} from "@/types/console";

const TEMPLATES: ConsoleTemplate[] = [
  {
    id: "carga",
    label: "Transporte / Gandolas",
    marketplaceName: "Carga Pesada Venezuela",
    disputeMode: "ArbiterOnly",
    requiresIdentity: true,
    providerName: "TransAndes C.A.",
    clientName: "Alimentos Carabobo",
    modality: "DateRange",
    amountUsdc: 2800,
    providerBondUsdc: 600,
  },
  {
    id: "stayke",
    label: "Alquileres (Stayke)",
    marketplaceName: "Stayke Alquileres Cortos",
    disputeMode: "Hybrid",
    requiresIdentity: true,
    providerName: "Posada Los Roques",
    clientName: "María González",
    modality: "DateRange",
    amountUsdc: 450,
    providerBondUsdc: 100,
  },
  {
    id: "servicios",
    label: "Servicios por Hitos",
    marketplaceName: "Talento Digital LatAm",
    disputeMode: "DecentralizedJury",
    requiresIdentity: false,
    providerName: "Estudio Caracas Dev",
    clientName: "Fintech Andina",
    modality: "Milestones",
    amountUsdc: 1500,
    providerBondUsdc: 200,
  },
];

function shortPda(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `${prefix}…${rand}`;
}

function nowTime(): string {
  return new Date().toLocaleTimeString("es-VE", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

export function PactumConsole() {
  const [selectedTemplate, setSelectedTemplate] = useState<ConsoleTemplate>(
    TEMPLATES[0],
  );
  const [marketplace, setMarketplace] = useState<MarketplaceRecord | null>(
    null,
  );
  const [provider, setProvider] = useState<RoleProfile | null>(null);
  const [client, setClient] = useState<RoleProfile | null>(null);
  const [agreement, setAgreement] = useState<AgreementRecord | null>(null);
  const [events, setEvents] = useState<ConsoleEvent[]>([]);

  function pushEvent(program: ConsoleEvent["program"], message: string) {
    setEvents((prev) => [
      {
        id: `${Date.now()}-${Math.random()}`,
        timestamp: nowTime(),
        program,
        message,
      },
      ...prev,
    ]);
  }

  function handleSelectTemplate(tpl: ConsoleTemplate) {
    setSelectedTemplate(tpl);
    setMarketplace(null);
    setProvider(null);
    setClient(null);
    setAgreement(null);
    pushEvent("pactum-core", `Plantilla cargada: ${tpl.label}`);
  }

  function handleCreateMarketplace(data: {
    name: string;
    disputeMode: DisputeMode;
    requiresIdentity: boolean;
  }) {
    const next: MarketplaceRecord = {
      id: `mkt-${Date.now()}`,
      pda: shortPda("MKT"),
      name: data.name,
      disputeMode: data.disputeMode,
      requiresIdentity: data.requiresIdentity,
    };
    setMarketplace(next);
    pushEvent(
      "pactum-core",
      `Marketplace creado: ${next.name} (${next.disputeMode})`,
    );
  }

  function handleCreateRoles(data: {
    providerName: string;
    clientName: string;
  }) {
    setProvider({
      role: "Provider",
      name: data.providerName,
      pda: shortPda("PRV"),
      completedAgreements: 0,
      reputationScore: "Nuevo",
    });
    setClient({
      role: "Client",
      name: data.clientName,
      pda: shortPda("CLI"),
      completedAgreements: 0,
      reputationScore: "Nuevo",
    });
    pushEvent(
      "pactum-core",
      `Roles registrados: ${data.providerName} & ${data.clientName}`,
    );
  }

  function handleCreateAgreement(data: {
    modality: AgreementModality;
    amountUsdc: number;
    providerBondUsdc: number;
  }) {
    const next: AgreementRecord = {
      id: `agr-${Date.now()}`,
      pda: shortPda("AGR"),
      vaultPda: shortPda("VLT"),
      modality: data.modality,
      amountUsdc: data.amountUsdc,
      providerBondUsdc: data.providerBondUsdc,
      status: "Proposed",
    };
    setAgreement(next);
    pushEvent(
      "pactum-escrow",
      `Acuerdo propuesto (${next.modality}) por $${next.amountUsdc} USDC`,
    );
  }

  function handleTransitionStatus(nextStatus: AgreementStatus) {
    if (!agreement) return;
    setAgreement({ ...agreement, status: nextStatus });

    if (nextStatus === "Funded") {
      pushEvent(
        "pactum-escrow",
        `EscrowVault fondeado: $${agreement.amountUsdc + agreement.providerBondUsdc} USDC`,
      );
    } else if (nextStatus === "Submitted") {
      pushEvent(
        "pactum-escrow",
        "Entrega registrada; inicia ventana de aprobación de 24h",
      );
    } else if (nextStatus === "DisputedP2P") {
      pushEvent(
        "pactum-disputes",
        "Disputa P2P abierta (24h directas con $0 de comisión)",
      );
    } else if (nextStatus === "Completed") {
      pushEvent(
        "pactum-escrow",
        `Fondos liberados ($${agreement.amountUsdc} USDC) y reputación actualizada`,
      );
      if (provider) {
        setProvider({
          ...provider,
          completedAgreements: provider.completedAgreements + 1,
          reputationScore: "5.0★ (1)",
        });
      }
      if (client) {
        setClient({
          ...client,
          completedAgreements: client.completedAgreements + 1,
          reputationScore: "5.0★ (1)",
        });
      }
    }
  }

  return (
    <section
      id="consola"
      className="max-w-7xl mx-auto px-6 md:px-10 py-10 md:py-14"
    >
      {/* Quick-fill templates */}
      <div className="flex flex-wrap items-center gap-2.5 mb-8">
        <span className="font-mono text-xs text-[#64748B] mr-2">
          PLANTILLAS RÁPIDAS:
        </span>
        {TEMPLATES.map((tpl) => {
          const active = tpl.id === selectedTemplate.id;
          return (
            <button
              key={tpl.id}
              type="button"
              onClick={() => handleSelectTemplate(tpl)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md border transition-colors cursor-pointer ${
                active
                  ? "bg-[#4F46E5] text-white border-[#4F46E5]"
                  : "bg-white text-[#334155] border-[#CBD5E1] hover:border-[#94A3B8]"
              }`}
            >
              {tpl.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          <MarketplaceForm
            key={`mkt-${selectedTemplate.id}`}
            defaultName={selectedTemplate.marketplaceName}
            defaultDisputeMode={selectedTemplate.disputeMode}
            defaultRequiresIdentity={selectedTemplate.requiresIdentity}
            activeMarketplace={marketplace}
            onCreateMarketplace={handleCreateMarketplace}
          />
          <RolesForm
            key={`roles-${selectedTemplate.id}`}
            activeMarketplace={marketplace}
            defaultProviderName={selectedTemplate.providerName}
            defaultClientName={selectedTemplate.clientName}
            provider={provider}
            client={client}
            onCreateRoles={handleCreateRoles}
          />
          <AgreementForm
            key={`agr-${selectedTemplate.id}`}
            provider={provider}
            client={client}
            defaultModality={selectedTemplate.modality}
            defaultAmountUsdc={selectedTemplate.amountUsdc}
            defaultBondUsdc={selectedTemplate.providerBondUsdc}
            agreement={agreement}
            onCreateAgreement={handleCreateAgreement}
            onTransitionStatus={handleTransitionStatus}
          />
        </div>

        <div className="lg:col-span-5 lg:sticky lg:top-24">
          <LedgerInspector
            marketplace={marketplace}
            provider={provider}
            client={client}
            agreement={agreement}
            events={events}
          />
        </div>
      </div>
    </section>
  );
}
