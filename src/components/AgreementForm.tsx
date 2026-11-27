"use client";

import { useForm } from "@tanstack/react-form";

import type {
  AgreementModality,
  AgreementRecord,
  AgreementStatus,
  RoleProfile,
} from "@/types/console";

interface AgreementFormProps {
  provider: RoleProfile | null;
  client: RoleProfile | null;
  defaultModality: AgreementModality;
  defaultAmountUsdc: number;
  defaultBondUsdc: number;
  agreement: AgreementRecord | null;
  onCreateAgreement: (data: {
    modality: AgreementModality;
    amountUsdc: number;
    providerBondUsdc: number;
  }) => void;
  onTransitionStatus: (nextStatus: AgreementStatus) => void;
}

export function AgreementForm({
  provider,
  client,
  defaultModality,
  defaultAmountUsdc,
  defaultBondUsdc,
  agreement,
  onCreateAgreement,
  onTransitionStatus,
}: AgreementFormProps) {
  const form = useForm({
    defaultValues: {
      modality: defaultModality,
      amountUsdc: defaultAmountUsdc,
      providerBondUsdc: defaultBondUsdc,
    },
    onSubmit: async ({ value }) => {
      onCreateAgreement(value);
    },
  });

  const isDisabled = !provider || !client;

  return (
    <div
      className={`bg-white border border-[#E3E8EE] rounded-lg p-6 transition-opacity ${
        isDisabled ? "opacity-60" : ""
      }`}
    >
      <div className="flex items-center justify-between gap-4 mb-5">
        <div>
          <span className="font-mono text-[11px] font-semibold text-[#4F46E5]">
            PASO 3
          </span>
          <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#0F172A]">
            Crear Acuerdo y Probar Escrow
          </h2>
        </div>
        {agreement && (
          <span className="font-mono text-[11px] text-[#4F46E5] bg-[#EEF2FF] border border-[#C7D2FE] px-2.5 py-1 rounded">
            {agreement.status}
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
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <form.Field name="modality">
            {(field) => (
              <div>
                <label
                  htmlFor="agreement-modality"
                  className="block text-xs font-semibold text-[#334155] mb-1.5"
                >
                  Modalidad
                </label>
                <select
                  id="agreement-modality"
                  value={field.state.value}
                  onChange={(e) =>
                    field.handleChange(e.target.value as AgreementModality)
                  }
                  disabled={isDisabled}
                  className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-md px-3 py-2 text-sm text-[#0F172A]"
                >
                  <option value="OneTime">Pago único</option>
                  <option value="Milestones">Por hitos</option>
                  <option value="DateRange">Rango de fechas</option>
                </select>
              </div>
            )}
          </form.Field>

          <form.Field name="amountUsdc">
            {(field) => (
              <div>
                <label
                  htmlFor="agreement-amount"
                  className="block text-xs font-semibold text-[#334155] mb-1.5"
                >
                  Monto (USDC)
                </label>
                <input
                  id="agreement-amount"
                  type="number"
                  min={1}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(Number(e.target.value))}
                  disabled={isDisabled}
                  className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-md px-3.5 py-2 text-sm font-mono text-[#0F172A]"
                />
              </div>
            )}
          </form.Field>

          <form.Field name="providerBondUsdc">
            {(field) => (
              <div>
                <label
                  htmlFor="agreement-bond"
                  className="block text-xs font-semibold text-[#334155] mb-1.5"
                >
                  Fianza opcional (USDC)
                </label>
                <input
                  id="agreement-bond"
                  type="number"
                  min={0}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(Number(e.target.value))}
                  disabled={isDisabled}
                  className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-md px-3.5 py-2 text-sm font-mono text-[#0F172A]"
                />
              </div>
            )}
          </form.Field>
        </div>

        <div className="flex flex-wrap gap-2.5 pt-1">
          <button
            type="submit"
            disabled={isDisabled}
            className="bg-[#4F46E5] hover:bg-[#4338CA] disabled:bg-[#94A3B8] text-white font-semibold px-4 py-2 text-sm rounded-md transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            Crear Acuerdo
          </button>

          {agreement?.status === "Proposed" && (
            <button
              type="button"
              onClick={() => onTransitionStatus("Funded")}
              className="bg-[#059669] hover:bg-[#047857] text-white font-semibold px-4 py-2 text-sm rounded-md cursor-pointer"
            >
              Fondear Escrow (100 %)
            </button>
          )}

          {agreement?.status === "Funded" && (
            <button
              type="button"
              onClick={() => onTransitionStatus("Submitted")}
              className="bg-[#0F172A] hover:bg-[#1E293B] text-white font-semibold px-4 py-2 text-sm rounded-md cursor-pointer"
            >
              Registrar Entrega
            </button>
          )}

          {agreement?.status === "Submitted" && (
            <>
              <button
                type="button"
                onClick={() => onTransitionStatus("Completed")}
                className="bg-[#059669] hover:bg-[#047857] text-white font-semibold px-4 py-2 text-sm rounded-md cursor-pointer"
              >
                Aprobar y Liberar Pago
              </button>
              <button
                type="button"
                onClick={() => onTransitionStatus("DisputedP2P")}
                className="border border-[#DC2626] text-[#DC2626] hover:bg-[#FEF2F2] font-semibold px-4 py-2 text-sm rounded-md cursor-pointer"
              >
                Abrir Disputa P2P (24h)
              </button>
            </>
          )}

          {agreement?.status === "DisputedP2P" && (
            <button
              type="button"
              onClick={() => onTransitionStatus("Completed")}
              className="bg-[#059669] hover:bg-[#047857] text-white font-semibold px-4 py-2 text-sm rounded-md cursor-pointer"
            >
              Resolver P2P (Costo $0)
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
