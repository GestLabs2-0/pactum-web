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
      className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-5 space-y-4"
    >
      <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-[#0F172A]">
        Enviar entregable del milestone
      </h3>

      <form.Field name="summary">
        {(field) => (
          <div>
            <label
              htmlFor="deliverable-summary"
              className="block text-xs font-medium text-[#334155] mb-1"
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
              className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#0F172A]"
            />
          </div>
        )}
      </form.Field>

      <form.Field name="url">
        {(field) => (
          <div>
            <label
              htmlFor="deliverable-url"
              className="block text-xs font-medium text-[#334155] mb-1"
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
              className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#0F172A]"
            />
          </div>
        )}
      </form.Field>

      <button
        type="submit"
        disabled={submitting}
        className="bg-[#4F46E5] hover:bg-[#4338CA] disabled:opacity-60 text-white text-xs font-semibold px-4 py-2.5 rounded-lg cursor-pointer"
      >
        {submitting ? "Enviando…" : "Registrar entregable"}
      </button>
    </form>
  );
}
