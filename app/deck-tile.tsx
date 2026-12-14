import Link from "next/link";
import { progressPercent } from "@/lib/leitner";
import { ProgressBar } from "./progress-bar";

type Deck = { id: string; name: string; cards: { box: number }[] };

export function DeckTile({ deck }: { deck: Deck }) {
  const count = deck.cards.length;

  return (
    <li className="panel flex flex-col gap-3 border-t-6 border-t-accent">
      <Link href={`/decks/${deck.id}`} className="block">
        <span className="block break-words font-display text-xl font-bold">{deck.name}</span>
        <span className="text-sm text-muted">{count === 1 ? "1 card" : `${count} cards`}</span>
      </Link>
      <div className="mt-auto space-y-3">
        <ProgressBar percent={progressPercent(deck.cards)} label={`${deck.name} progress`} />
        {count > 0 ? (
          <Link href={`/decks/${deck.id}/study`} aria-label={`Study ${deck.name}`} className="btn btn-primary block text-center">
            Study
          </Link>
        ) : (
          <Link href={`/decks/${deck.id}`} className="btn block text-center">Add cards</Link>
        )}
      </div>
    </li>
  );
}
