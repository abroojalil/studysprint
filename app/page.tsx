import Link from "next/link";
import { db } from "@/lib/supabase";
import { DeckForm } from "./deck-form";

export const dynamic = "force-dynamic";

export default async function Home() {
  const { data: decks, error } = await db()
    .from("decks")
    .select("id, name")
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
          {decks.map((deck) => (
            <li key={deck.id}>
              <Link href={`/decks/${deck.id}`} className="panel block break-words font-bold hover:border-accent">
                {deck.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
