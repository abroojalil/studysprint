"use client";

import { deleteCard, updateCard } from "./actions";
import { CardForm } from "./card-form";

type Card = { id: string; front: string; back: string; box: number };

export function CardItem({ deckId, card }: { deckId: string; card: Card }) {
  return (
    <li className="space-y-2 rounded border p-3">
      <p className="text-sm">Box {card.box}</p>
      <p className="break-words font-medium">{card.front}</p>
      <p className="break-words">{card.back}</p>
      <details>
        <summary className="cursor-pointer">Edit</summary>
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
        <button className="underline">Delete</button>
      </form>
    </li>
  );
}
