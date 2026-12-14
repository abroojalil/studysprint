import { db } from "@/lib/supabase";
import { DeckForm } from "./deck-form";
import { DeckTile } from "./deck-tile";

export const dynamic = "force-dynamic";

export default async function Home() {
  const { data: decks, error } = await db()
    .from("decks")
    .select("id, name, cards(box)")
    .order("created_at");
  if (error) throw new Error(error.message);

  return (
    <main className="page max-w-3xl!">
      <header>
        <h1>StudySprint</h1>
        <p className="text-muted">Pick a deck and practise your weakest cards first.</p>
      </header>
      <DeckForm />
      {decks.length === 0 ? (
        <p>No decks yet. Create your first one.</p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {decks.map((deck) => (
            <DeckTile key={deck.id} deck={deck} />
          ))}
        </ul>
      )}
    </main>
  );
}
