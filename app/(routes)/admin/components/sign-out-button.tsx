"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export default function SignOutButton() {
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);

  async function signOut() {
    setBusy(true);
    setError(false);
    try {
      const result = await authClient.signOut();
      if (result.error) {
        setError(true);
        return;
      }
      window.location.replace("/sign-in");
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="shrink-0 text-sm text-slate-700">
      <button type="button" disabled={busy} onClick={signOut}>Cerrar sesión</button>
      {error && <p role="alert">Intentá de nuevo.</p>}
    </div>
  );
}
