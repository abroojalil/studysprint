export type Validated<T> = { ok: true; value: T } | { ok: false; error: string };

const DECK_NAME_MAX = 80;

export function validateDeckName(raw: string): Validated<string> {
  const name = raw.trim();
  if (!name) return { ok: false, error: "Deck name is required" };
  if (name.length > DECK_NAME_MAX) {
    return { ok: false, error: `Deck name must be ${DECK_NAME_MAX} characters or fewer` };
  }
  return { ok: true, value: name };
}
