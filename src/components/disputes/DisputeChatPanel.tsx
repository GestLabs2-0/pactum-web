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
    <section className="bg-[#F7FFF3] border border-[#331E36]/14 rounded-[20px] p-6 space-y-4">
      <div>
        <span className="font-mono text-[11px] font-medium text-[#41337A] uppercase">
          Chat rápido P2P
        </span>
        <h2 className="landing-display text-lg font-medium text-[#331E36] mt-0.5">
          Negociación directa antes de escalar
        </h2>
      </div>

      <div className="space-y-3 max-h-80 overflow-y-auto rounded-[14px] bg-[#ECFEE8] border border-[#331E36]/14 p-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`rounded-xl p-3.5 text-sm border ${
              msg.isProposal
                ? "bg-[#C2EFEB]/70 border-[#331E36]/15"
                : "bg-[#F7FFF3] border-[#331E36]/14"
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="font-mono text-xs font-medium text-[#331E36]">
                {msg.senderLabel}
                {msg.isProposal ? " · Propuesta directa" : ""}
              </span>
              <span className="font-mono text-[11px] text-[#331E36]/60">
                {msg.timestamp}
              </span>
            </div>
            <p className="text-[#331E36]/80 leading-relaxed">{msg.content}</p>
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
                className="w-full rounded-xl border border-[#331E36]/20 bg-[#ECFEE8] px-3.5 py-2.5 text-sm text-[#331E36]"
              />
            </div>
          )}
        </form.Field>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <form.Field name="isProposal">
            {(field) => (
              <label
                htmlFor="dispute-proposal"
                className="inline-flex items-center gap-2 text-xs text-[#331E36]/80 cursor-pointer"
              >
                <input
                  id="dispute-proposal"
                  type="checkbox"
                  disabled={disabled}
                  checked={field.state.value}
                  onChange={(e) => field.handleChange(e.target.checked)}
                  className="accent-[#41337A]"
                />
                <span>Marcar como propuesta formal de acuerdo</span>
              </label>
            )}
          </form.Field>

          <button
            type="submit"
            disabled={disabled}
            className="bg-[#331E36] hover:bg-[#41337A] disabled:opacity-50 text-[#ECFEE8] text-xs font-medium px-5 py-2 rounded-full cursor-pointer"
          >
            Enviar mensaje
          </button>
        </div>
      </form>
    </section>
  );
}
