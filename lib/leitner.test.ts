import { describe, expect, it } from "vitest";
import { answerQueue, countByBox, nextBox, progressPercent, studyOrder } from "./leitner";

describe("nextBox", () => {
  it("moves a box 2 card to box 3 when answered correctly", () => {
    expect(nextBox(2, true)).toBe(3);
  });

  it("keeps a box 5 card in box 5 when answered correctly", () => {
    expect(nextBox(5, true)).toBe(5);
  });

  it("sends a box 4 card to box 1 when answered wrong", () => {
    expect(nextBox(4, false)).toBe(1);
  });
});

describe("studyOrder", () => {
  it("puts the box 1 card first among boxes 3, 1 and 2", () => {
    const cards = [
      { id: "c", box: 3, created_at: "2026-01-01" },
      { id: "a", box: 1, created_at: "2026-01-02" },
      { id: "b", box: 2, created_at: "2026-01-03" },
    ];
    expect(studyOrder(cards).map((card) => card.id)).toEqual(["a", "b", "c"]);
  });

  it("shows the oldest card first within a box", () => {
    const cards = [
      { id: "new", box: 1, created_at: "2026-03-01" },
      { id: "old", box: 1, created_at: "2026-02-01" },
    ];
    expect(studyOrder(cards).map((card) => card.id)).toEqual(["old", "new"]);
  });
});

describe("answerQueue", () => {
  it("drops a card answered correctly", () => {
    expect(answerQueue(["a", "b"], true)).toEqual(["b"]);
  });

  it("moves a missed card to the end", () => {
    expect(answerQueue(["a", "b", "c"], false)).toEqual(["b", "c", "a"]);
  });

  it("repeats the last card until it is answered correctly", () => {
    expect(answerQueue(["a"], false)).toEqual(["a"]);
  });
});

describe("countByBox", () => {
  it("counts the cards in each of the five boxes", () => {
    expect(countByBox([{ box: 1 }, { box: 3 }, { box: 1 }, { box: 5 }])).toEqual([2, 0, 1, 0, 1]);
  });
});

describe("progressPercent", () => {
  it("is 0 when every card is in box 1", () => {
    expect(progressPercent([{ box: 1 }, { box: 1 }])).toBe(0);
  });

  it("is 100 when every card is in box 5", () => {
    expect(progressPercent([{ box: 5 }])).toBe(100);
  });

  it("averages how far the cards have climbed", () => {
    expect(progressPercent([{ box: 1 }, { box: 3 }])).toBe(25);
  });

  it("is 0 for a deck with no cards", () => {
    expect(progressPercent([])).toBe(0);
  });
});
