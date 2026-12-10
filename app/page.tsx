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
    <main className="mx-auto max-w-xl space-y-6 p-4">
      <h1 className="text-2xl font-bold">StudySprint</h1>
      <DeckForm />
      {decks.length === 0 ? (
        <p>No decks yet. Create your first one.</p>
      ) : (
        <ul className="space-y-2">
          {decks.map((deck) => (
            <li key={deck.id}>
              <Link href={`/decks/${deck.id}`} className="block rounded border px-3 py-2">
                {deck.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
