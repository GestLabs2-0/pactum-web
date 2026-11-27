"use client";

import { useForm } from "@tanstack/react-form";

import type { MarketplaceRecord, RoleProfile } from "@/types/console";

interface RolesFormProps {
  activeMarketplace: MarketplaceRecord | null;
  defaultProviderName: string;
  defaultClientName: string;
  provider: RoleProfile | null;
  client: RoleProfile | null;
  onCreateRoles: (data: { providerName: string; clientName: string }) => void;
}

export function RolesForm({
  activeMarketplace,
  defaultProviderName,
  defaultClientName,
  provider,
  client,
  onCreateRoles,
}: RolesFormProps) {
  const form = useForm({
    defaultValues: {
      providerName: defaultProviderName,
      clientName: defaultClientName,
    },
    onSubmit: async ({ value }) => {
      onCreateRoles(value);
    },
  });

  const isDisabled = !activeMarketplace;

  return (
    <div
      className={`bg-white border border-[#E3E8EE] rounded-lg p-6 transition-opacity ${
        isDisabled ? "opacity-60" : ""
      }`}
    >
      <div className="flex items-center justify-between gap-4 mb-5">
        <div>
          <span className="font-mono text-[11px] font-semibold text-[#4F46E5]">
            PASO 2
          </span>
          <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#0F172A]">
            Crear Proveedor y Cliente
          </h2>
        </div>
        {provider && client && (
          <span className="font-mono text-[11px] text-[#059669] bg-[#ECFDF5] border border-[#A7F3D0] px-2.5 py-1 rounded">
            Roles listos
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
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <form.Field name="providerName">
            {(field) => (
              <div>
                <label
                  htmlFor="provider-name"
                  className="block text-xs font-semibold text-[#334155] mb-1.5"
                >
                  Proveedor (quien entrega)
                </label>
                <input
                  id="provider-name"
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  disabled={isDisabled}
                  required
                  placeholder="Ej. TransAndes C.A."
                  className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-md px-3.5 py-2 text-sm text-[#0F172A] disabled:cursor-not-allowed"
                />
              </div>
            )}
          </form.Field>

          <form.Field name="clientName">
            {(field) => (
              <div>
                <label
                  htmlFor="client-name"
                  className="block text-xs font-semibold text-[#334155] mb-1.5"
                >
                  Cliente (quien paga)
                </label>
                <input
                  id="client-name"
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  disabled={isDisabled}
                  required
                  placeholder="Ej. Alimentos Carabobo"
                  className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-md px-3.5 py-2 text-sm text-[#0F172A] disabled:cursor-not-allowed"
                />
              </div>
            )}
          </form.Field>
        </div>

        <button
          type="submit"
          disabled={isDisabled}
          className="bg-[#0F172A] hover:bg-[#1E293B] disabled:bg-[#94A3B8] text-white font-semibold px-4 py-2 text-sm rounded-md transition-colors cursor-pointer disabled:cursor-not-allowed"
        >
          Registrar perfiles en este mercado
        </button>
      </form>
    </div>
  );
}
