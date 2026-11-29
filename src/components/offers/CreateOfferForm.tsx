"use client";

import { useForm } from "@tanstack/react-form";

import type { CreateOfferInput } from "@/types/offer";

interface CreateOfferFormProps {
  marketplacePda: string;
  submitting: boolean;
  onCreate: (input: CreateOfferInput) => Promise<unknown>;
}

export function CreateOfferForm({
  marketplacePda,
  submitting,
  onCreate,
}: CreateOfferFormProps) {
  const form = useForm({
    defaultValues: {
      title: "",
      summary: "",
      category: "Desarrollo",
      deliverablesText: "Repositorio con código, Documentación de uso",
      basePriceUsdc: 500,
      providerBondUsdc: 50,
      requiredClientBondUsdc: 0,
      approvalWindowSecs: 86400,
    },
    onSubmit: async ({ value }) => {
      if (!value.title.trim() || !value.summary.trim()) return;
      await onCreate({
        marketplacePda,
        title: value.title.trim(),
        summary: value.summary.trim(),
        category: value.category.trim() || "General",
        deliverablesText: value.deliverablesText,
        basePriceUsdc: Number(value.basePriceUsdc) || 100,
        providerBondUsdc: Number(value.providerBondUsdc) || 0,
        requiredClientBondUsdc: Number(value.requiredClientBondUsdc) || 0,
        approvalWindowSecs: Number(value.approvalWindowSecs) || 86400,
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
      className="bg-[#F7FFF3] border border-[#331E36]/14 rounded-[20px] p-6 space-y-4"
    >
      <div>
        <h2 className="landing-display text-lg font-medium text-[#331E36]">
          Publicar nueva oferta como Proveedor
        </h2>
        <p className="text-xs text-[#331E36]/65 mt-0.5">
          El borrador genera su hash de contenido antes de registrarse on-chain.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <form.Field name="title">
          {(field) => (
            <div>
              <label
                htmlFor="offer-title"
                className="block text-xs font-medium text-[#334155] mb-1.5"
              >
                Título de la oferta
              </label>
              <input
                id="offer-title"
                type="text"
                required
                placeholder="Ej. Integración de pagos USDC en Next.js"
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                className="w-full rounded-xl border border-[#331E36]/20 bg-[#ECFEE8] px-3.5 py-2 text-sm text-[#331E36]"
              />
            </div>
          )}
        </form.Field>

        <form.Field name="category">
          {(field) => (
            <div>
              <label
                htmlFor="offer-category"
                className="block text-xs font-medium text-[#334155] mb-1.5"
              >
                Categoría
              </label>
              <input
                id="offer-category"
                type="text"
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                className="w-full rounded-xl border border-[#331E36]/20 bg-[#ECFEE8] px-3.5 py-2 text-sm text-[#331E36]"
              />
            </div>
          )}
        </form.Field>
      </div>

      <form.Field name="summary">
        {(field) => (
          <div>
            <label
              htmlFor="offer-summary"
              className="block text-xs font-medium text-[#334155] mb-1.5"
            >
              Resumen del alcance
            </label>
            <textarea
              id="offer-summary"
              rows={2}
              required
              placeholder="Describe qué incluye el servicio y cómo se valida la entrega."
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm text-[#0F172A]"
            />
          </div>
        )}
      </form.Field>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <form.Field name="basePriceUsdc">
          {(field) => (
            <div>
              <label
                htmlFor="offer-price"
                className="block text-xs font-medium text-[#334155] mb-1.5"
              >
                Precio base (USDC)
              </label>
              <input
                id="offer-price"
                type="number"
                min={1}
                value={field.state.value}
                onChange={(e) => field.handleChange(Number(e.target.value))}
                className="w-full rounded-xl border border-[#331E36]/20 bg-[#ECFEE8] px-3.5 py-2 text-sm text-[#331E36]"
              />
            </div>
          )}
        </form.Field>

        <form.Field name="providerBondUsdc">
          {(field) => (
            <div>
              <label
                htmlFor="offer-provider-bond"
                className="block text-xs font-medium text-[#334155] mb-1.5"
              >
                Bono Proveedor (USDC)
              </label>
              <input
                id="offer-provider-bond"
                type="number"
                min={0}
                value={field.state.value}
                onChange={(e) => field.handleChange(Number(e.target.value))}
                className="w-full rounded-xl border border-[#331E36]/20 bg-[#ECFEE8] px-3.5 py-2 text-sm text-[#331E36]"
              />
            </div>
          )}
        </form.Field>

        <form.Field name="requiredClientBondUsdc">
          {(field) => (
            <div>
              <label
                htmlFor="offer-client-bond"
                className="block text-xs font-medium text-[#334155] mb-1.5"
              >
                Bono Cliente (USDC)
              </label>
              <input
                id="offer-client-bond"
                type="number"
                min={0}
                value={field.state.value}
                onChange={(e) => field.handleChange(Number(e.target.value))}
                className="w-full rounded-xl border border-[#331E36]/20 bg-[#ECFEE8] px-3.5 py-2 text-sm text-[#331E36]"
              />
            </div>
          )}
        </form.Field>
      </div>

      <div className="flex justify-end pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="bg-[#4F46E5] hover:bg-[#4338CA] disabled:opacity-60 text-white text-sm font-semibold px-5 py-2.5 rounded-lg cursor-pointer"
        >
          {submitting ? "Publicando…" : "Publicar oferta"}
        </button>
      </div>
    </form>
  );
}
