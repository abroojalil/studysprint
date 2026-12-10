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

const CARD_SIDE_MAX = 200;

function sideError(label: "Front" | "Back", text: string): string | null {
  if (!text) return `${label} is required`;
  if (text.length > CARD_SIDE_MAX) return `${label} must be ${CARD_SIDE_MAX} characters or fewer`;
  return null;
}

export function validateCard(
  rawFront: string,
  rawBack: string,
): Validated<{ front: string; back: string }> {
  const front = rawFront.trim();
  const back = rawBack.trim();
  const error = sideError("Front", front) ?? sideError("Back", back);
  return error ? { ok: false, error } : { ok: true, value: { front, back } };
}
