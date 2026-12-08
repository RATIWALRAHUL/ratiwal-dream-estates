"use client";

import { useState } from "react";

type State = { kind: "idle" } | { kind: "busy" } | { kind: "done"; message: string } | { kind: "error"; message: string };

export function UnsubscribeForm({ id, token }: { id: string; token: string }) {
  const [state, setState] = useState<State>({ kind: "idle" });

  async function confirm() {
    setState({ kind: "busy" });
    try {
      const res = await fetch("/api/newsletter/unsubscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, t: token }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || "We could not process your request.");
      setState({ kind: "done", message: data.message });
    } catch (err) {
      const message = err instanceof Error && !(err instanceof TypeError) && !(err instanceof SyntaxError)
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
      <p className="text-sm text-slate-700">Confirm that you no longer want to receive the Ratiwal Dream Estates property newsletter.</p>
      {state.kind === "error" && <p role="alert" className="text-sm text-red-700">{state.message}</p>}
      <button
        type="button"
        onClick={confirm}
        disabled={state.kind === "busy"}
        className="rounded-xl bg-[#087fc3] px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
      >
        {state.kind === "busy" ? "Unsubscribing…" : "Unsubscribe"}
      </button>
    </div>
  );
}
