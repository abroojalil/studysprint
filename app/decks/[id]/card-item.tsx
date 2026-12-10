"use client";

import { deleteCard, updateCard } from "./actions";
import { CardForm } from "./card-form";

type Card = { id: string; front: string; back: string; box: number };

export function CardItem({ deckId, card }: { deckId: string; card: Card }) {
  return (
    <li className="panel space-y-2">
      <p className="text-sm text-muted">Box {card.box}</p>
      <p className="break-words font-bold">{card.front}</p>
      <p className="break-words">{card.back}</p>
      <details>
        <summary className="link">Edit</summary>
        <CardForm
          key={`${card.front}|${card.back}`}
          action={updateCard.bind(null, deckId, card.id)}
          submitLabel="Save changes"
          front={card.front}
          back={card.back}
        />
      </details>
      <form
        action={deleteCard.bind(null, deckId, card.id)}
        onSubmit={(event) => {
          if (!confirm("Delete this card?")) event.preventDefault();
        }}
      >
        <button className="link text-danger">Delete</button>
      </form>
    </li>
  );
}
