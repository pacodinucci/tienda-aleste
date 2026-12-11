"use client";

import { useState, type FormEvent } from "react";
import { authClient } from "@/lib/auth-client";

export default function SignInForm({ token, invalidLink }: {
  token?: string;
  invalidLink: boolean;
}) {
  const [mode, setMode] = useState(token ? "reset" : invalidLink ? "request" : "sign-in");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(
    invalidLink ? "El enlace venció o ya se usó. Solicitá otro." : "",
  );

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") ?? "").trim().toLowerCase();
    const password = String(data.get("password") ?? "");
    setMessage("");
    setBusy(true);

    try {
      if (mode === "request") {
        const { error } = await authClient.requestPasswordReset({ email, redirectTo: "/sign-in" });
        setMessage(error
          ? "No pudimos procesar la solicitud. Intentá de nuevo."
          : "Si ese correo tiene acceso al panel, vas a recibir un enlace.");
      } else if (mode === "reset") {
        const { error } = await authClient.resetPassword({ newPassword: password, token });
        if (error) {
          setMessage("No pudimos cambiar la contraseña. Revisá el enlace o solicitá otro.");
          return;
        }
        window.location.replace("/sign-in");
      } else {
        const { error } = await authClient.signIn.email({ email, password });
        if (error) {
          setMessage("No pudimos iniciar sesión. Revisá tu correo y contraseña.");
          return;
        }
        window.location.replace("/admin/dashboard");
      }
    } catch {
      setMessage("Ocurrió un error. Intentá de nuevo.");
    } finally {
      setBusy(false);
    }
  }

  const inputClass = "mt-1 w-full rounded-lg border border-slate-400 bg-transparent px-3 py-2";
  return (
    <form key={mode} onSubmit={submit} className="space-y-4">
      {mode !== "reset" && (
        <label className="block text-sm">
          Email
          <input className={inputClass} name="email" type="email" autoComplete="email" required />
        </label>
      )}
      {mode !== "request" && (
        <label className="block text-sm">
          {mode === "reset" ? "Nueva contraseña" : "Contraseña"}
          <input
            className={inputClass}
            name="password"
            type="password"
            autoComplete={mode === "reset" ? "new-password" : "current-password"}
            minLength={mode === "reset" ? 12 : undefined}
            maxLength={128}
            required
          />
        </label>
      )}
      {message && <p role="status" className="text-sm">{message}</p>}
      <button disabled={busy} className="w-full rounded-lg bg-sky-800 px-3 py-2 font-medium disabled:opacity-60">
        {mode === "request" ? "Enviar enlace" : mode === "reset" ? "Guardar contraseña" : "Ingresar"}
      </button>
      <button
        type="button"
        disabled={busy}
        className="text-sm underline"
        onClick={() => {
          setMessage("");
          setMode(mode === "request" ? "sign-in" : "request");
        }}
      >
        {mode === "request" ? "Volver al ingreso" : "Crear o recuperar mi contraseña"}
      </button>
    </form>
  );
}
