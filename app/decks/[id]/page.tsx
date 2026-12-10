import Link from "next/link";
import { notFound } from "next/navigation";
import { BOXES, countByBox } from "@/lib/leitner";
import { db } from "@/lib/supabase";
import { addCard } from "./actions";
import { CardForm } from "./card-form";
import { CardItem } from "./card-item";

export default async function DeckPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = db();
  const { data: deck } = await supabase.from("decks").select("id, name").eq("id", id).maybeSingle();
  if (!deck) notFound();

  const { data: cards, error } = await supabase
    .from("cards")
    .select("id, front, back, box")
    .eq("deck_id", id)
    .order("created_at");
  if (error) throw new Error(error.message);
  const counts = countByBox(cards);

  return (
    <main className="mx-auto max-w-xl space-y-6 p-4">
      <Link href="/" className="underline">All decks</Link>
      <h1 className="break-words text-2xl font-bold">{deck.name}</h1>
      <dl className="grid grid-cols-5 gap-2 text-center">
        {BOXES.map((box, i) => (
          <div key={box} className="rounded border p-2">
            <dt className="text-sm">Box {box}</dt>
            <dd className="text-xl font-bold">{counts[i]}</dd>
          </div>
        ))}
      </dl>
      <Link href={`/decks/${deck.id}/study`} className="inline-block rounded border px-4 py-2">Study deck</Link>
      <CardForm action={addCard.bind(null, deck.id)} submitLabel="Add card" />
      <ul className="space-y-2">
        {cards.map((card) => (
          <CardItem key={card.id} deckId={deck.id} card={card} />
        ))}
      </ul>
    </main>
  );
}
