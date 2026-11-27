"use client";

import { useForm } from "@tanstack/react-form";

import type { DisputeMode, MarketplaceRecord } from "@/types/console";

interface MarketplaceFormProps {
  defaultName: string;
  defaultDisputeMode: DisputeMode;
  defaultRequiresIdentity: boolean;
  onCreateMarketplace: (data: {
    name: string;
    disputeMode: DisputeMode;
    requiresIdentity: boolean;
  }) => void;
  activeMarketplace: MarketplaceRecord | null;
}

export function MarketplaceForm({
  defaultName,
  defaultDisputeMode,
  defaultRequiresIdentity,
  onCreateMarketplace,
  activeMarketplace,
}: MarketplaceFormProps) {
  const form = useForm({
    defaultValues: {
      name: defaultName,
      disputeMode: defaultDisputeMode,
      requiresIdentity: defaultRequiresIdentity,
    },
    onSubmit: async ({ value }) => {
      onCreateMarketplace(value);
    },
  });

  return (
    <div className="bg-white border border-[#E3E8EE] rounded-lg p-6">
      <div className="flex items-center justify-between gap-4 mb-5">
        <div>
          <span className="font-mono text-[11px] font-semibold text-[#4F46E5]">
            PASO 1
          </span>
          <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#0F172A]">
            Definir Marketplace
          </h2>
        </div>
        {activeMarketplace && (
          <span className="font-mono text-[11px] text-[#059669] bg-[#ECFDF5] border border-[#A7F3D0] px-2.5 py-1 rounded">
            Activo
          </span>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          void form.handleSubmit();
        }}
        className="space-y-4"
      >
        <form.Field name="name">
          {(field) => (
            <div>
              <label
                htmlFor="marketplace-name"
                className="block text-xs font-semibold text-[#334155] mb-1.5"
              >
                Nombre del mercado
              </label>
              <input
                id="marketplace-name"
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                required
                placeholder="Ej. Transporte de Carga Venezuela"
                className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-md px-3.5 py-2 text-sm text-[#0F172A]"
              />
            </div>
          )}
        </form.Field>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <form.Field name="disputeMode">
            {(field) => (
              <div>
                <label
                  htmlFor="dispute-mode"
                  className="block text-xs font-semibold text-[#334155] mb-1.5"
                >
                  Modelo de disputas
                </label>
                <select
                  id="dispute-mode"
                  value={field.state.value}
                  onChange={(e) =>
                    field.handleChange(e.target.value as DisputeMode)
                  }
                  className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-md px-3 py-2 text-sm text-[#0F172A]"
                >
                  <option value="ArbiterOnly">Árbitros aprobados (B2B)</option>
                  <option value="DecentralizedJury">
                    Jurado descentralizado
                  </option>
                  <option value="Hybrid">Híbrido (P2P + Árbitro/Jurado)</option>
                </select>
              </div>
            )}
          </form.Field>

          <form.Field name="requiresIdentity">
            {(field) => (
              <div className="flex items-end pb-1">
                <label
                  htmlFor="requires-identity"
                  className="flex items-center gap-2.5 text-sm text-[#334155] cursor-pointer select-none"
                >
                  <input
                    id="requires-identity"
                    type="checkbox"
                    checked={field.state.value}
                    onChange={(e) => field.handleChange(e.target.checked)}
                    className="w-4 h-4 accent-[#4F46E5]"
                  />
                  Exigir verificación de identidad
                </label>
              </div>
            )}
          </form.Field>
        </div>

        <button
          type="submit"
          className="bg-[#0F172A] hover:bg-[#1E293B] text-white font-semibold px-4 py-2 text-sm rounded-md transition-colors cursor-pointer"
        >
          {activeMarketplace ? "Actualizar Marketplace" : "Crear Marketplace"}
        </button>
      </form>
    </div>
  );
}
