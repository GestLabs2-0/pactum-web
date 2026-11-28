"use client";

import { useForm } from "@tanstack/react-form";

import type { DisputeMessage, SendDisputeMessageInput } from "@/types/dispute";

interface DisputeChatPanelProps {
  messages: DisputeMessage[];
  disabled: boolean;
  onSendMessage: (input: SendDisputeMessageInput) => Promise<void>;
}

export function DisputeChatPanel({
  messages,
  disabled,
  onSendMessage,
}: DisputeChatPanelProps) {
  const form = useForm({
    defaultValues: {
      content: "",
      isProposal: false,
    },
    onSubmit: async ({ value }) => {
      if (!value.content.trim()) return;
      await onSendMessage({
        content: value.content.trim(),
        isProposal: value.isProposal,
      });
      form.reset();
    },
  });

  return (
    <section className="bg-white border border-[#E3E8EE] rounded-2xl p-6 space-y-4">
      <div>
        <span className="font-mono text-[11px] font-semibold text-[#4F46E5] uppercase">
          Chat rápido P2P
        </span>
        <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#0F172A] mt-0.5">
          Negociación directa antes de escalar
        </h2>
      </div>

      <div className="space-y-3 max-h-80 overflow-y-auto rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`rounded-xl p-3.5 text-sm border ${
              msg.isProposal
                ? "bg-[#EEF2FF] border-[#C7D2FE]"
                : msg.senderRole === "system"
                  ? "bg-white border-[#E2E8F0]"
                  : "bg-white border-[#CBD5E1]"
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="font-mono text-xs font-semibold text-[#0F172A]">
                {msg.senderLabel}
                {msg.isProposal ? " · Propuesta directa" : ""}
              </span>
              <span className="font-mono text-[11px] text-[#64748B]">
                {msg.timestamp}
              </span>
            </div>
            <p className="text-[#334155] leading-relaxed">{msg.content}</p>
          </div>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          void form.handleSubmit();
        }}
        className="space-y-3 pt-2"
      >
        <form.Field name="content">
          {(field) => (
            <div>
              <label htmlFor="dispute-message" className="sr-only">
                Mensaje o propuesta de acuerdo
              </label>
              <textarea
                id="dispute-message"
                rows={2}
                disabled={disabled}
                placeholder="Escribe un mensaje o propuesta de acuerdo directo…"
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-sm text-[#0F172A]"
              />
            </div>
          )}
        </form.Field>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <form.Field name="isProposal">
            {(field) => (
              <label
                htmlFor="dispute-proposal"
                className="inline-flex items-center gap-2 text-xs text-[#334155] cursor-pointer"
              >
                <input
                  id="dispute-proposal"
                  type="checkbox"
                  disabled={disabled}
                  checked={field.state.value}
                  onChange={(e) => field.handleChange(e.target.checked)}
                />
                <span>Marcar como propuesta formal de acuerdo</span>
              </label>
            )}
          </form.Field>

          <button
            type="submit"
            disabled={disabled}
            className="bg-[#4F46E5] hover:bg-[#4338CA] disabled:opacity-50 text-white text-xs font-semibold px-4 py-2 rounded-lg cursor-pointer"
          >
            Enviar mensaje
          </button>
        </div>
      </form>
    </section>
  );
}
