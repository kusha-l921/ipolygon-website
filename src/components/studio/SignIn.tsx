"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import { Logo } from "@/components/ui/Logo";
import { buttonClass } from "@/components/ui/Button";
import { request } from "./request";

const never = () => () => {};

/** The only door into the studio. `onDone` lets an editor sign in again without losing open work. */
export function SignIn({ ready, onDone }: { ready: boolean; onDone?: () => void }) {
  const [error, setError] = useState(
    ready ? "" : "Sign-in is not set up yet. Add STUDIO_ADMIN_PASSWORD and STUDIO_SESSION_SECRET, as shown in .env.example.",
  );
  // Until the page's scripts run, the browser would send the form by itself. POST also keeps the passcode out of the address.
  const awake = useSyncExternalStore(never, () => true, () => false);
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const passcode = new FormData(e.currentTarget).get("passcode");
    const result = await request("/api/studio/auth/login", "POST", { passcode });
    if (!result.ok) {
      setError(result.error);
      setBusy(false);
    } else if (onDone) onDone();
    else window.location.reload();
  }

  return (
    <main className="grid min-h-dvh place-items-center bg-cream px-5">
      <form method="post" onSubmit={submit} className="w-full max-w-sm panel round-28 p-8">
        <Logo tone="black" className="h-8" />
        <h1 className="display mt-8 text-[34px]">Studio</h1>
        <label htmlFor="passcode" className="mt-6 block font-medium">
          Passcode
        </label>
        <input
          id="passcode"
          name="passcode"
          type="password"
          autoComplete="current-password"
          required
          autoFocus
          disabled={!ready}
          aria-describedby="passcode-error"
          className="mt-2 block w-full round-14 border border-navy/40 bg-paper px-4 py-3 text-[17px] focus:border-accent focus:outline-2 focus:outline-offset-0 focus:outline-accent"
        />
        <p id="passcode-error" role="alert" className="mt-3 text-[15px] text-red-700 empty:hidden">
          {error}
        </p>
        <button disabled={busy || !ready || !awake} className={`mt-6 w-full cursor-pointer disabled:opacity-60 ${buttonClass()}`}>
          {busy ? "One moment..." : "Open the studio"}
        </button>
      </form>
    </main>
  );
}
