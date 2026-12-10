"use client";

import { useActionState } from "react";
import type { FormState } from "@/app/actions";

type Props = {
  action: (prev: FormState, form: FormData) => Promise<FormState>;
  submitLabel: string;
  front?: string;
  back?: string;
};

type Typed = FormState & { front?: string; back?: string };

export function CardForm({ action, submitLabel, front = "", back = "" }: Props) {
  // Keep what was typed when the server rejects it; clear the add form on success.
  const [state, formAction, pending] = useActionState<Typed, FormData>(
    async (prev, form) => {
      const result = await action(prev, form);
      if (!result.error) return result;
      return { ...result, front: String(form.get("front")), back: String(form.get("back")) };
    },
    {},
  );

  return (
    <form action={formAction} className="space-y-2">
      <label className="block">
        Front (question)
        <input name="front" defaultValue={state.front ?? front} className="w-full rounded border px-3 py-2" />
      </label>
      <label className="block">
        Back (answer)
        <input name="back" defaultValue={state.back ?? back} className="w-full rounded border px-3 py-2" />
      </label>
      {state.error && <p role="alert" className="text-red-700">{state.error}</p>}
      <button disabled={pending} className="rounded border px-4 py-2">{submitLabel}</button>
    </form>
  );
}
