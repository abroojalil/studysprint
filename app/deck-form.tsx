"use client";

import { useActionState } from "react";
import { createDeck, type FormState } from "./actions";

type Typed = FormState & { name?: string };

export function DeckForm() {
  // Keep what was typed when the server rejects it.
  const [state, action, pending] = useActionState<Typed, FormData>(async (prev, form) => {
    const result = await createDeck(prev, form);
    return result.error ? { ...result, name: String(form.get("name")) } : result;
  }, {});

  return (
    <form action={action} className="space-y-2">
      <label htmlFor="name" className="block font-bold">New deck</label>
      <div className="flex flex-wrap gap-2">
        <input id="name" name="name" defaultValue={state.name} className="field mt-0! min-w-0 flex-1" />
        <button disabled={pending} className="btn btn-primary">Create deck</button>
      </div>
      {state.error && <p role="alert" className="error">{state.error}</p>}
    </form>
  );
}
