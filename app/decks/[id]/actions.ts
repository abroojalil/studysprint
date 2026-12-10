"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/supabase";
import { validateCard } from "@/lib/validation";
import type { FormState } from "@/app/actions";

const SAVE_FAILED = "Could not save the card. Try again.";

function readCard(form: FormData) {
  return validateCard(String(form.get("front") ?? ""), String(form.get("back") ?? ""));
}

export async function addCard(deckId: string, _prev: FormState, form: FormData): Promise<FormState> {
  const card = readCard(form);
  if (!card.ok) return { error: card.error };

  const { error } = await db().from("cards").insert({ deck_id: deckId, ...card.value });
  if (error) return { error: SAVE_FAILED };

  revalidatePath(`/decks/${deckId}`);
  return {};
}

export async function updateCard(
  deckId: string,
  cardId: string,
  _prev: FormState,
  form: FormData,
): Promise<FormState> {
  const card = readCard(form);
  if (!card.ok) return { error: card.error };

  const { error } = await db().from("cards").update(card.value).eq("id", cardId);
  if (error) return { error: SAVE_FAILED };

  revalidatePath(`/decks/${deckId}`);
  return {};
}

export async function deleteCard(deckId: string, cardId: string): Promise<void> {
  const { error } = await db().from("cards").delete().eq("id", cardId);
  if (error) throw new Error(error.message);
  revalidatePath(`/decks/${deckId}`);
}
