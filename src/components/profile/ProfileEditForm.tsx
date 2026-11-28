"use client";

import { useForm } from "@tanstack/react-form";
import { useEffect } from "react";

import type { SyncUserInput } from "@/types/profile";

interface ProfileEditFormProps {
  initialName: string;
  initialEmail: string;
  saving: boolean;
  onSave: (input: SyncUserInput) => Promise<void>;
}

export function ProfileEditForm({
  initialName,
  initialEmail,
  saving,
  onSave,
}: ProfileEditFormProps) {
  const form = useForm({
    defaultValues: {
      name: initialName,
      email: initialEmail,
    },
    onSubmit: async ({ value }) => {
      await onSave({
        name: value.name.trim(),
        email: value.email.trim(),
      });
    },
  });

  useEffect(() => {
    form.setFieldValue("name", initialName);
    form.setFieldValue("email", initialEmail);
  }, [form, initialEmail, initialName]);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        void form.handleSubmit();
      }}
      className="bg-white border border-[#E3E8EE] rounded-2xl p-6 space-y-4 shadow-[0_1px_3px_rgba(15,23,42,0.04)]"
    >
      <div>
        <span className="font-mono text-[11px] font-semibold text-[#4F46E5] uppercase">
          Datos off-chain
        </span>
        <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#0F172A] mt-0.5">
          Información de contacto
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <form.Field name="name">
          {(field) => (
            <div>
              <label
                htmlFor="profile-name"
                className="block text-xs font-medium text-[#334155] mb-1.5"
              >
                Nombre o alias
              </label>
              <input
                id="profile-name"
                type="text"
                placeholder="Ej. Estudio Sol"
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm text-[#0F172A]"
              />
            </div>
          )}
        </form.Field>

        <form.Field name="email">
          {(field) => (
            <div>
              <label
                htmlFor="profile-email"
                className="block text-xs font-medium text-[#334155] mb-1.5"
              >
                Correo electrónico
              </label>
              <input
                id="profile-email"
                type="email"
                placeholder="equipo@ejemplo.com"
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm text-[#0F172A]"
              />
            </div>
          )}
        </form.Field>
      </div>

      <div className="flex justify-end pt-2">
        <button
          type="submit"
          disabled={saving}
          className="bg-[#4F46E5] hover:bg-[#4338CA] disabled:opacity-60 text-white text-xs font-semibold px-5 py-2.5 rounded-lg cursor-pointer"
        >
          {saving ? "Guardando…" : "Guardar cambios"}
        </button>
      </div>
    </form>
  );
}
