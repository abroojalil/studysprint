import Link from "next/link";
import { notFound } from "next/navigation";
import { ProgressBar } from "@/app/progress-bar";
import { BOXES, countByBox, progressPercent } from "@/lib/leitner";
import { db } from "@/lib/supabase";
import { addCard } from "./actions";
import { CardForm } from "./card-form";
import { CardItem } from "./card-item";
import { Section } from "./section";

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
      <header>
        <h1>{deck.name}</h1>
        <p className="text-muted">{cards.length === 1 ? "1 card" : `${cards.length} cards`}</p>
      </header>

      {cards.length === 0 ? (
        <p>Add your first card below, then you can study.</p>
      ) : (
        <Link href={`/decks/${deck.id}/study`} className="btn btn-primary block w-full py-4 text-center text-xl">
          Study now
        </Link>
      )}

      <section aria-label="Progress" className="panel px-0">
        <div className="mb-4 px-4">
          <ProgressBar percent={progressPercent(cards)} label="Deck progress" />
        </div>
        <div className="flex justify-between px-4 text-sm text-muted">
          <span>Needs practice</span>
          <span>Known</span>
        </div>
        <dl className="mt-2 grid grid-cols-5 divide-x divide-line text-center">
          {BOXES.map((box, i) => (
            <div key={box}>
              <dt className="text-sm text-muted">Box {box}</dt>
              <dd className="font-display text-2xl font-bold">{counts[i]}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Section title="Add a card" startOpen={cards.length === 0}>
        <CardForm action={addCard.bind(null, deck.id)} submitLabel="Add card" />
      </Section>

      {cards.length > 0 && (
        <Section title={`Manage cards (${cards.length})`}>
          <ul className="divide-y divide-line">
            {cards.map((card) => (
              <CardItem key={card.id} deckId={deck.id} card={card} />
            ))}
          </ul>
        </Section>
      )}
    </main>
  );
}
