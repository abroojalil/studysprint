"use server";

import { revalidatePath } from "next/cache";
import { nextBox } from "@/lib/leitner";
import { db } from "@/lib/supabase";

// The box is read from the database, so the client cannot choose it.
export async function recordAnswer(deckId: string, cardId: string, correct: boolean) {
  const supabase = db();
  const { data: card } = await supabase.from("cards").select("box").eq("id", cardId).maybeSingle();
  if (!card) return { ok: false };

  const { error } = await supabase
    .from("cards")
    .update({ box: nextBox(card.box, correct === true) })
    .eq("id", cardId);
  if (error) return { ok: false };

  revalidatePath(`/decks/${deckId}`);
  return { ok: true };
}
