export const BOXES = [1, 2, 3, 4, 5] as const;

export function countByBox(cards: { box: number }[]): number[] {
  return BOXES.map((box) => cards.filter((card) => card.box === box).length);
}

export function nextBox(box: number, correct: boolean): number {
  return correct ? Math.min(box + 1, BOXES.length) : 1;
}

export function studyOrder<T extends { box: number; created_at: string }>(cards: T[]): T[] {
  return [...cards].sort((a, b) => a.box - b.box || a.created_at.localeCompare(b.created_at));
}

// The first item is the card just answered. A missed card goes to the back.
export function answerQueue<T>(queue: T[], correct: boolean): T[] {
  const [current, ...rest] = queue;
  return correct || current === undefined ? rest : [...rest, current];
}

// Box 1 counts as 0% and box 5 as 100%.
export function progressPercent(cards: { box: number }[]): number {
  if (cards.length === 0) return 0;
  const climbed = cards.reduce((sum, card) => sum + card.box - 1, 0);
  return Math.round((climbed / (cards.length * (BOXES.length - 1))) * 100);
}
