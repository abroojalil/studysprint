"use client";

import { useActionState } from "react";
import type { FormState } from "@/app/actions";

type Props = {
  action: (prev: FormState, form: FormData) => Promise<FormState>;
  submitLabel: string;
  front?: string;
  back?: string;
  onSaved?: () => void;
  onCancel?: () => void;
};

type Typed = FormState & { front?: string; back?: string };

export function CardForm({ action, submitLabel, front = "", back = "", onSaved, onCancel }: Props) {
  // Keep what was typed when the server rejects it; clear the add form on success.
  const [state, formAction, pending] = useActionState<Typed, FormData>(
    async (prev, form) => {
      const result = await action(prev, form);
      if (!result.error) {
        onSaved?.();
        return result;
      }
      return { ...result, front: String(form.get("front")), back: String(form.get("back")) };
    },
    {},
  );

  return (
    <form action={formAction} className="space-y-2">
      <label className="block">
        Front (question)
        <input name="front" defaultValue={state.front ?? front} className="field" />
      </label>
      <label className="block">
        Back (answer)
        <input name="back" defaultValue={state.back ?? back} className="field" />
      </label>
      {state.error && <p role="alert" className="error">{state.error}</p>}
      <div className="flex gap-3">
        <button disabled={pending} className="btn">{submitLabel}</button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="link min-h-11">Cancel</button>
        )}
      </div>
    </form>
  );
}
