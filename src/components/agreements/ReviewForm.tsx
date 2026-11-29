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
      className="bg-[#ECFEE8] border border-[#331E36]/14 rounded-[14px] p-5 space-y-4"
    >
      <h3 className="landing-display text-base font-medium text-[#331E36]">
        Calificar a la contraparte
      </h3>

      <form.Field name="rating">
        {(field) => (
          <div>
            <label
              htmlFor="review-rating"
              className="block text-xs font-medium text-[#331E36]/80 mb-1"
            >
              Puntuación (1 a 5)
            </label>
            <select
              id="review-rating"
              value={field.state.value}
              onChange={(e) => field.handleChange(Number(e.target.value))}
              className="w-full rounded-xl border border-[#331E36]/20 bg-[#F7FFF3] px-3.5 py-2 text-sm text-[#331E36]"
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
              className="block text-xs font-medium text-[#331E36]/80 mb-1"
            >
              Comentario
            </label>
            <textarea
              id="review-comment"
              rows={2}
              placeholder="Resume tu experiencia con este acuerdo."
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
        {submitting ? "Enviando…" : "Publicar reseña"}
      </button>
    </form>
  );
}
