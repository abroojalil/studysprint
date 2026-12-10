import { describe, expect, it } from "vitest";
import { countByBox } from "./leitner";

describe("countByBox", () => {
  it("counts the cards in each of the five boxes", () => {
    expect(countByBox([{ box: 1 }, { box: 3 }, { box: 1 }, { box: 5 }])).toEqual([2, 0, 1, 0, 1]);
  });
});
