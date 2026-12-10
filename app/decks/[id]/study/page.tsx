import Link from "next/link";
import { notFound } from "next/navigation";
import { studyOrder } from "@/lib/leitner";
import { db } from "@/lib/supabase";
import { Session } from "./session";

export default async function StudyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = db();
  const { data: deck } = await supabase.from("decks").select("id, name").eq("id", id).maybeSingle();
  if (!deck) notFound();

  const { data: cards, error } = await supabase
    .from("cards")
    .select("id, front, back, box, created_at")
    .eq("deck_id", id);
  if (error) throw new Error(error.message);

  return (
    <main className="page">
      <Link href={`/decks/${deck.id}`} className="link">Back to deck</Link>
      <h1>Study: {deck.name}</h1>
      {cards.length === 0 ? <p>Add a card first</p> : <Session deckId={deck.id} cards={studyOrder(cards)} />}
    </main>
  );
}
