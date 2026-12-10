"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/supabase";
import { validateDeckName } from "@/lib/validation";

export type FormState = { error?: string };

export async function createDeck(_prev: FormState, form: FormData): Promise<FormState> {
  const name = validateDeckName(String(form.get("name") ?? ""));
  if (!name.ok) return { error: name.error };

  const { error } = await db().from("decks").insert({ name: name.value });
  if (error?.code === "23505") return { error: "A deck with this name already exists" };
  if (error) return { error: "Could not save the deck. Try again." };

  revalidatePath("/");
  return {};
}
