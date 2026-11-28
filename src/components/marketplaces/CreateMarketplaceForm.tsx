"use client";

import { useForm } from "@tanstack/react-form";

import type { DisputeMode } from "@/types/console";
import type { CreateMarketplaceInput } from "@/types/marketplace";

interface CreateMarketplaceFormProps {
  submitting: boolean;
  onCreate: (input: CreateMarketplaceInput) => Promise<unknown>;
}

export function CreateMarketplaceForm({
  submitting,
  onCreate,
}: CreateMarketplaceFormProps) {
  const form = useForm({
    defaultValues: {
      name: "",
      disputeMode: "Hybrid" as DisputeMode,
      clientRequiresKyc: false,
      minJuryFeeUsdc: 20,
    },
    onSubmit: async ({ value }) => {
      if (!value.name.trim()) return;
      await onCreate({
        name: value.name.trim(),
        disputeMode: value.disputeMode,
        clientRequiresKyc: value.clientRequiresKyc,
        minJuryFeeUsdc: Number(value.minJuryFeeUsdc) || 15,
      });
      form.reset();
    },
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        void form.handleSubmit();
      }}
      className="bg-white border border-[#E3E8EE] rounded-2xl p-6 space-y-5 shadow-[0_4px_20px_rgba(15,23,42,0.04)]"
    >
      <div>
        <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#0F172A]">
          Crear nuevo marketplace
        </h2>
        <p className="text-xs text-[#64748B] mt-0.5">
          Define las reglas de disputa y verificación para este mercado.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <form.Field name="name">
          {(field) => (
            <div>
              <label
                htmlFor="marketplace-name"
                className="block text-xs font-medium text-[#334155] mb-1.5"
              >
                Nombre del mercado
              </label>
              <input
                id="marketplace-name"
                type="text"
                required
                placeholder="Ej. Servicios Legales Web3"
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm text-[#0F172A] bg-white"
              />
            </div>
          )}
        </form.Field>

        <form.Field name="disputeMode">
          {(field) => (
            <div>
              <label
                htmlFor="marketplace-dispute-mode"
                className="block text-xs font-medium text-[#334155] mb-1.5"
              >
                Modo de disputas
              </label>
              <select
                id="marketplace-dispute-mode"
                value={field.state.value}
                onChange={(e) =>
                  field.handleChange(e.target.value as DisputeMode)
                }
                className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm text-[#0F172A] bg-white"
              >
                <option value="Hybrid">Híbrido (Jurado + Regulado)</option>
                <option value="DecentralizedJury">
                  Jurado Descentralizado
                </option>
                <option value="ArbiterOnly">Árbitro Regulado</option>
              </select>
            </div>
          )}
        </form.Field>

        <form.Field name="minJuryFeeUsdc">
          {(field) => (
            <div>
              <label
                htmlFor="marketplace-jury-fee"
                className="block text-xs font-medium text-[#334155] mb-1.5"
              >
                Tarifa mínima de jurado (USDC)
              </label>
              <input
                id="marketplace-jury-fee"
                type="number"
                min={1}
                value={field.state.value}
                onChange={(e) => field.handleChange(Number(e.target.value))}
                className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm text-[#0F172A] bg-white"
              />
            </div>
          )}
        </form.Field>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#F1F5F9]">
        <form.Field name="clientRequiresKyc">
          {(field) => (
            <label
              htmlFor="marketplace-kyc"
              className="inline-flex items-center gap-2 text-sm text-[#334155] cursor-pointer"
            >
              <input
                id="marketplace-kyc"
                type="checkbox"
                checked={field.state.value}
                onChange={(e) => field.handleChange(e.target.checked)}
                className="rounded border-[#CBD5E1]"
              />
              <span>Exigir verificación de identidad (SAS Attestation)</span>
            </label>
          )}
        </form.Field>

        <button
          type="submit"
          disabled={submitting}
          className="bg-[#4F46E5] hover:bg-[#4338CA] disabled:opacity-60 text-white text-sm font-semibold px-5 py-2 rounded-lg transition-colors cursor-pointer"
        >
          {submitting ? "Creando…" : "Publicar mercado"}
        </button>
      </div>
    </form>
  );
}
