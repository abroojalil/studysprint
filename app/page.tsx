import Link from "next/link";
import { db } from "@/lib/supabase";
import { DeckForm } from "./deck-form";

export const dynamic = "force-dynamic";

export default async function Home() {
  const { data: decks, error } = await db()
    .from("decks")
    .select("id, name, cards(count)")
    .order("created_at");
  if (error) throw new Error(error.message);

  return (
    <main className="page">
      <header>
        <h1>StudySprint</h1>
        <p className="text-muted">Pick a deck and practise your weakest cards first.</p>
      </header>
      <DeckForm />
      {decks.length === 0 ? (
        <p>No decks yet. Create your first one.</p>
      ) : (
        <ul className="space-y-2">
          {decks.map((deck) => {
            const count = deck.cards[0]?.count ?? 0;
            return (
              <li key={deck.id} className="panel flex items-center gap-3">
                <Link href={`/decks/${deck.id}`} className="min-w-0 flex-1">
                  <span className="block break-words font-bold">{deck.name}</span>
                  <span className="text-sm text-muted">{count === 1 ? "1 card" : `${count} cards`}</span>
                </Link>
                {count > 0 && (
                  <Link href={`/decks/${deck.id}/study`} aria-label={`Study ${deck.name}`} className="btn btn-primary">
                    Study
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
}
