"use client";

import { useState } from "react";
import { deleteCard, updateCard } from "./actions";
import { CardForm } from "./card-form";

type Card = { id: string; front: string; back: string; box: number };

export function CardItem({ deckId, card }: { deckId: string; card: Card }) {
  const [editing, setEditing] = useState(false);

  if (editing) {
    return (
      <li className="py-3">
        <CardForm
          action={updateCard.bind(null, deckId, card.id)}
          submitLabel="Save"
          front={card.front}
          back={card.back}
          onSaved={() => setEditing(false)}
          onCancel={() => setEditing(false)}
        />
      </li>
    );
  }

  return (
    <li className="space-y-1 py-3">
      <p className="break-words font-bold">{card.front}</p>
      <p className="break-words">{card.back}</p>
      <div className="flex items-center gap-4 text-sm">
        <span className="mr-auto text-muted">Box {card.box}</span>
        <button onClick={() => setEditing(true)} className="link min-h-11">Edit</button>
        <form
          action={deleteCard.bind(null, deckId, card.id)}
          onSubmit={(event) => {
            if (!confirm("Delete this card?")) event.preventDefault();
          }}
        >
          <button className="link min-h-11 text-danger">Delete</button>
        </form>
      </div>
    </li>
  );
}
