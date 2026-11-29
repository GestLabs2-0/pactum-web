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
      className="bg-[#F7FFF3] border border-[#331E36]/14 rounded-[20px] p-6 space-y-4"
    >
      <div>
        <span className="font-mono text-[11px] font-medium text-[#41337A] uppercase">
          Datos off-chain
        </span>
        <h2 className="landing-display text-lg font-medium text-[#331E36] mt-0.5">
          Información de contacto
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <form.Field name="name">
          {(field) => (
            <div>
              <label
                htmlFor="profile-name"
                className="block text-xs font-medium text-[#331E36]/80 mb-1.5"
              >
                Nombre o alias
              </label>
              <input
                id="profile-name"
                type="text"
                placeholder="Ej. Estudio Sol"
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                className="w-full rounded-xl border border-[#331E36]/20 bg-[#ECFEE8] px-3.5 py-2 text-sm text-[#331E36]"
              />
            </div>
          )}
        </form.Field>

        <form.Field name="email">
          {(field) => (
            <div>
              <label
                htmlFor="profile-email"
                className="block text-xs font-medium text-[#331E36]/80 mb-1.5"
              >
                Correo electrónico
              </label>
              <input
                id="profile-email"
                type="email"
                placeholder="equipo@ejemplo.com"
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                className="w-full rounded-xl border border-[#331E36]/20 bg-[#ECFEE8] px-3.5 py-2 text-sm text-[#331E36]"
              />
            </div>
          )}
        </form.Field>
      </div>

      <div className="flex justify-end pt-2">
        <button
          type="submit"
          disabled={saving}
          className="bg-[#331E36] hover:bg-[#41337A] disabled:opacity-60 text-[#ECFEE8] text-xs font-medium px-5 py-2.5 rounded-full cursor-pointer"
        >
          {saving ? "Guardando…" : "Guardar cambios"}
        </button>
      </div>
    </form>
  );
}
