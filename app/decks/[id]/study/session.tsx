"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { answerQueue } from "@/lib/leitner";
import { recordAnswer } from "./actions";

type Card = { id: string; front: string; back: string };

export function Session({ deckId, cards }: { deckId: string; cards: Card[] }) {
  const [queue, setQueue] = useState(cards);
  const [flipped, setFlipped] = useState(false);
  const [failed, setFailed] = useState(false);
  const [saving, startSaving] = useTransition();
  const card = queue[0];

  if (!card) {
    return (
      <div className="space-y-4 text-center">
        <p className="text-xl font-bold">Finished! You got every card.</p>
        <Link href={`/decks/${deckId}`} className="underline">Back to deck</Link>
      </div>
    );
  }

  function answer(correct: boolean) {
    startSaving(async () => {
      const result = await recordAnswer(deckId, card.id, correct);
      setFailed(!result.ok);
      if (!result.ok) return;
      setQueue((current) => answerQueue(current, correct));
      setFlipped(false);
    });
  }

  return (
    <div className="space-y-4 text-center">
      <p>{queue.length} left</p>
      <div className="flex min-h-48 flex-col justify-center rounded border p-6">
        <p className="text-sm">{flipped ? "Answer" : "Question"}</p>
        <p className="break-words text-2xl">{flipped ? card.back : card.front}</p>
      </div>
      {!flipped ? (
        <button onClick={() => setFlipped(true)} className="rounded border px-6 py-3">
          Flip card
        </button>
      ) : (
        <div className="flex justify-center gap-3">
          <button disabled={saving} onClick={() => answer(false)} className="rounded border px-6 py-3">
            Missed it
          </button>
          <button disabled={saving} onClick={() => answer(true)} className="rounded border px-6 py-3">
            Got it
          </button>
        </div>
      )}
      {failed && <p role="alert" className="text-red-700">Could not save. Try again.</p>}
    </div>
  );
}
