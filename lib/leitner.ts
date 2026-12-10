export const BOXES = [1, 2, 3, 4, 5] as const;

export function countByBox(cards: { box: number }[]): number[] {
  return BOXES.map((box) => cards.filter((card) => card.box === box).length);
}
