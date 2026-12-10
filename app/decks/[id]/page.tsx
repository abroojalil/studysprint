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
    <main className="page">
      <Link href="/" className="link">All decks</Link>
      <h1>{deck.name}</h1>
      <dl className="panel grid grid-cols-5 divide-x divide-line px-0 text-center">
        {BOXES.map((box, i) => (
          <div key={box}>
            <dt className="text-sm text-muted">Box {box}</dt>
            <dd className="font-display text-2xl font-bold">{counts[i]}</dd>
          </div>
        ))}
      </dl>
      <Link href={`/decks/${deck.id}/study`} className="btn btn-primary">Study deck</Link>
      <CardForm action={addCard.bind(null, deck.id)} submitLabel="Add card" />
      <ul className="space-y-3">
        {cards.map((card) => (
          <CardItem key={card.id} deckId={deck.id} card={card} />
        ))}
      </ul>
    </main>
  );
}
