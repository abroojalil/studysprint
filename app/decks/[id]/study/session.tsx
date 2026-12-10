"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { answerQueue } from "@/lib/leitner";
import { recordAnswer } from "./actions";

type Card = { id: string; front: string; back: string };

function Face({ side, text, hidden, back }: { side: string; text: string; hidden: boolean; back?: boolean }) {
  return (
    <div aria-hidden={hidden} className={`flip-face panel flex flex-col items-center justify-center gap-3 p-6 ${back ? "flip-back" : ""}`}>
      <p className="text-sm text-muted">{side}</p>
      <p className="w-full break-words font-display text-3xl">{text}</p>
    </div>
  );
}

export function Session({ deckId, cards }: { deckId: string; cards: Card[] }) {
  const [queue, setQueue] = useState(cards);
  const [flipped, setFlipped] = useState(false);
  const [failed, setFailed] = useState(false);
  const [turn, setTurn] = useState(0);
  const [saving, startSaving] = useTransition();
  const card = queue[0];

  if (!card) {
    return (
      <div className="space-y-4 text-center">
        <p className="font-display text-2xl font-bold">Finished! You got every card.</p>
        <Link href={`/decks/${deckId}`} className="link">Back to deck</Link>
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
      setTurn((n) => n + 1);
    });
  }

  return (
    <div className="space-y-4 text-center">
      <p className="text-muted">{queue.length} left</p>
      <div className="flip" aria-live="polite">
        {/* The key resets the card so the next question never shows its answer mid-turn. */}
        <div key={`${card.id}-${turn}`} className="flip-inner" data-flipped={flipped}>
          <Face side="Question" text={card.front} hidden={flipped} />
          <Face side="Answer" text={card.back} hidden={!flipped} back />
        </div>
      </div>
      {!flipped ? (
        <button onClick={() => setFlipped(true)} className="btn btn-primary w-full">
          Flip card
        </button>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          <button disabled={saving} onClick={() => answer(false)} className="btn">
            Missed it
          </button>
          <button disabled={saving} onClick={() => answer(true)} className="btn btn-primary">
            Got it
          </button>
        </div>
      )}
      {failed && <p role="alert" className="error">Could not save. Try again.</p>}
    </div>
  );
}
