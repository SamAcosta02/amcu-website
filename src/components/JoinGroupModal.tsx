"use client";

import { useEffect, useRef, useState } from "react";
import type { SmallGroup } from "@/data/types";
import { clsx } from "@/lib/clsx";

export interface JoinFormData {
  firstName: string;
  lastNamePaternal: string;
  lastNameMaternal: string;
  age: string;
  email: string;
  phone: string;
  website: string;
}

const emptyForm: JoinFormData = {
  firstName: "",
  lastNamePaternal: "",
  lastNameMaternal: "",
  age: "",
  email: "",
  phone: "",
  website: "",
};

interface JoinGroupModalProps {
  group: SmallGroup | null;
  onClose: () => void;
}

function FormField({
  id,
  label,
  type = "text",
  required,
  value,
  onChange,
}: {
  id: string;
  label: string;
  type?: string;
  required?: boolean;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label htmlFor={id} className="block">
      <span className="text-sm text-steel">
        {label}
        {required && <span className="text-petrol"> *</span>}
      </span>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full border-b border-petrol/20 bg-transparent py-2.5 font-sans text-base text-petrol placeholder:text-steel/40 focus:border-petrol focus:outline-none"
      />
    </label>
  );
}

export function JoinGroupModal({ group, onClose }: JoinGroupModalProps) {
  const [form, setForm] = useState<JoinFormData>(emptyForm);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!group) return;
    setForm(emptyForm);
    setStatus("idle");
    setErrorMessage("");
    dialogRef.current?.focus();
  }, [group]);

  useEffect(() => {
    if (!group) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [group, onClose]);

  if (!group) return null;

  function updateField(field: keyof JoinFormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!group) return;

    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/join-group", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          groupId: group._id,
          firstName: form.firstName.trim(),
          lastNamePaternal: form.lastNamePaternal.trim(),
          lastNameMaternal: form.lastNameMaternal.trim(),
          age: form.age.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          website: form.website,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error ?? "No se pudo enviar la solicitud.");
      }

      setStatus("success");
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "No se pudo enviar la solicitud."
      );
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      <button
        type="button"
        className="absolute inset-0 bg-petrol-dark/60 backdrop-blur-sm"
        aria-label="Cerrar formulario"
        onClick={onClose}
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="join-modal-title"
        tabIndex={-1}
        className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-2xl bg-white p-6 shadow-xl sm:rounded-2xl sm:p-8"
      >
        {status === "success" ? (
          <div className="py-8 text-center">
            <h2
              id="join-modal-title"
              className="font-display text-2xl font-bold text-petrol"
            >
              ¡Solicitud enviada!
            </h2>
            <p className="mt-4 text-steel">
              Gracias por tu interés en <strong>{group.name}</strong>. El líder del
              grupo te contactará pronto.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-8 rounded-full bg-petrol px-8 py-3 font-display text-sm font-bold uppercase tracking-wide text-cream hover:bg-petrol-dark"
            >
              Cerrar
            </button>
          </div>
        ) : (
          <>
            <h2
              id="join-modal-title"
              className="font-display text-sm font-bold uppercase tracking-widest text-gold"
            >
              Registro de datos
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-steel">
              Completa tus datos para unirte a{" "}
              <strong className="text-petrol">{group.name}</strong>. El líder del
              grupo recibirá tu información y se pondrá en contacto contigo.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <FormField
                id="firstName"
                label="Nombre"
                required
                value={form.firstName}
                onChange={(v) => updateField("firstName", v)}
              />
              <FormField
                id="lastNamePaternal"
                label="Apellido paterno"
                required
                value={form.lastNamePaternal}
                onChange={(v) => updateField("lastNamePaternal", v)}
              />
              <FormField
                id="lastNameMaternal"
                label="Apellido materno"
                required
                value={form.lastNameMaternal}
                onChange={(v) => updateField("lastNameMaternal", v)}
              />
              <FormField
                id="age"
                label="Edad"
                type="number"
                required
                value={form.age}
                onChange={(v) => updateField("age", v)}
              />
              <FormField
                id="email"
                label="Correo electrónico"
                type="email"
                required
                value={form.email}
                onChange={(v) => updateField("email", v)}
              />
              <FormField
                id="phone"
                label="Teléfono"
                type="tel"
                required
                value={form.phone}
                onChange={(v) => updateField("phone", v)}
              />

              {/* Honeypot — hidden from users, bots may fill it */}
              <input
                type="text"
                name="website"
                value={form.website}
                onChange={(e) => updateField("website", e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute -left-[9999px] h-0 w-0 opacity-0"
              />

              {status === "error" && (
                <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
                  {errorMessage}
                </p>
              )}

              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className={clsx(
                    "flex-1 rounded-full bg-petrol py-3 font-display text-sm font-bold uppercase tracking-wide text-cream transition-colors hover:bg-petrol-dark disabled:opacity-60"
                  )}
                >
                  {status === "loading" ? "Enviando…" : "Continuar"}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  disabled={status === "loading"}
                  className="flex-1 rounded-full bg-cream py-3 font-display text-sm font-bold uppercase tracking-wide text-steel transition-colors hover:bg-steel/10 disabled:opacity-60"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
