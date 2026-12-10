"use client";

import { useActionState } from "react";
import { createDeck } from "./actions";

export function DeckForm() {
  const [state, action, pending] = useActionState(createDeck, {});

  return (
    <form action={action} className="space-y-2">
      <label htmlFor="name" className="block font-medium">New deck</label>
      <div className="flex gap-2">
        <input id="name" name="name" className="min-w-0 flex-1 rounded border px-3 py-2" />
        <button disabled={pending} className="rounded border px-4 py-2">Create deck</button>
      </div>
      {state.error && <p role="alert" className="text-red-700">{state.error}</p>}
    </form>
  );
}
