"use client";

import { useState } from "react";

type State = { kind: "idle" } | { kind: "busy" } | { kind: "done"; message: string } | { kind: "error"; message: string };

/** A one-button confirmation (confirm or unsubscribe) that posts the signed link values and shows the result. */
export function NewsletterActionForm({
  endpoint,
  id,
  token,
  intro,
  button,
  busyLabel,
}: {
  endpoint: string;
  id: string;
  token: string;
  intro: string;
  button: string;
  busyLabel: string;
}) {
  const [state, setState] = useState<State>({ kind: "idle" });

  async function submit() {
    setState({ kind: "busy" });
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, t: token }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || "We could not process your request.");
      setState({ kind: "done", message: data.message });
    } catch (err) {
      const message =
        err instanceof Error && !(err instanceof TypeError) && !(err instanceof SyntaxError)
          ? err.message
          : "We could not process your request. Please try again.";
      setState({ kind: "error", message });
    }
  }

  if (state.kind === "done") {
    return <p role="status" className="text-sm text-emerald-800">{state.message}</p>;
  }
  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-700">{intro}</p>
      {state.kind === "error" && <p role="alert" className="text-sm text-red-700">{state.message}</p>}
      <button
        type="button"
        onClick={submit}
        disabled={state.kind === "busy"}
        className="rounded-xl bg-[#087fc3] px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
      >
        {state.kind === "busy" ? busyLabel : button}
      </button>
    </div>
  );
}
