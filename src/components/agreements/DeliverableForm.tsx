"use client";

import { useForm } from "@tanstack/react-form";

import type { SubmitDeliverableInput } from "@/types/agreement";

interface DeliverableFormProps {
  submitting: boolean;
  onSubmit: (input: SubmitDeliverableInput) => Promise<void>;
}

export function DeliverableForm({
  submitting,
  onSubmit,
}: DeliverableFormProps) {
  const form = useForm({
    defaultValues: {
      summary: "",
      url: "",
    },
    onSubmit: async ({ value }) => {
      if (!value.summary.trim() || !value.url.trim()) return;
      await onSubmit({
        summary: value.summary.trim(),
        url: value.url.trim(),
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
      className="bg-[#ECFEE8] border border-[#331E36]/14 rounded-[14px] p-5 space-y-4"
    >
      <h3 className="landing-display text-base font-medium text-[#331E36]">
        Enviar entregable del milestone
      </h3>

      <form.Field name="summary">
        {(field) => (
          <div>
            <label
              htmlFor="deliverable-summary"
              className="block text-xs font-medium text-[#331E36]/80 mb-1"
            >
              Resumen de entrega
            </label>
            <textarea
              id="deliverable-summary"
              rows={2}
              required
              placeholder="Describe lo completado y cómo verificarlo."
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              className="w-full rounded-xl border border-[#331E36]/20 bg-[#F7FFF3] px-3.5 py-2 text-sm text-[#331E36]"
            />
          </div>
        )}
      </form.Field>

      <form.Field name="url">
        {(field) => (
          <div>
            <label
              htmlFor="deliverable-url"
              className="block text-xs font-medium text-[#331E36]/80 mb-1"
            >
              Enlace de evidencia (repositorio, PDF o demo)
            </label>
            <input
              id="deliverable-url"
              type="url"
              required
              placeholder="https://github.com/..."
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              className="w-full rounded-xl border border-[#331E36]/20 bg-[#F7FFF3] px-3.5 py-2 text-sm text-[#331E36]"
            />
          </div>
        )}
      </form.Field>

      <button
        type="submit"
        disabled={submitting}
        className="bg-[#331E36] hover:bg-[#41337A] disabled:opacity-60 text-[#ECFEE8] text-xs font-medium px-5 py-2.5 rounded-full cursor-pointer"
      >
        {submitting ? "Enviando…" : "Registrar entregable"}
      </button>
    </form>
  );
}
