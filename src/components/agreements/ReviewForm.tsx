"use client";

import { useForm } from "@tanstack/react-form";

import type { SubmitReviewInput } from "@/types/agreement";

interface ReviewFormProps {
  submitting: boolean;
  onSubmit: (input: SubmitReviewInput) => Promise<void>;
}

export function ReviewForm({ submitting, onSubmit }: ReviewFormProps) {
  const form = useForm({
    defaultValues: {
      rating: 5,
      comment: "",
    },
    onSubmit: async ({ value }) => {
      await onSubmit({
        rating: Number(value.rating) || 5,
        comment: value.comment.trim(),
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
        Calificar a la contraparte
      </h3>

      <form.Field name="rating">
        {(field) => (
          <div>
            <label
              htmlFor="review-rating"
              className="block text-xs font-medium text-[#334155] mb-1"
            >
              Puntuación (1 a 5)
            </label>
            <select
              id="review-rating"
              value={field.state.value}
              onChange={(e) => field.handleChange(Number(e.target.value))}
              className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#0F172A]"
            >
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>
                  {n} estrellas
                </option>
              ))}
            </select>
          </div>
        )}
      </form.Field>

      <form.Field name="comment">
        {(field) => (
          <div>
            <label
              htmlFor="review-comment"
              className="block text-xs font-medium text-[#334155] mb-1"
            >
              Comentario
            </label>
            <textarea
              id="review-comment"
              rows={2}
              placeholder="Resume tu experiencia con este acuerdo."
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
        className="bg-[#0F172A] hover:bg-[#1E293B] disabled:opacity-60 text-white text-xs font-semibold px-4 py-2.5 rounded-lg cursor-pointer"
      >
        {submitting ? "Enviando…" : "Publicar reseña"}
      </button>
    </form>
  );
}
