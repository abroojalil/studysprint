import { describe, expect, it } from "vitest";
import { validateCard, validateDeckName } from "./validation";

describe("validateDeckName", () => {
  it("rejects an empty or spaces-only name", () => {
    expect(validateDeckName("   ")).toEqual({ ok: false, error: "Deck name is required" });
  });

  it("rejects a name of 81 characters", () => {
    expect(validateDeckName("a".repeat(81))).toEqual({
      ok: false,
      error: "Deck name must be 80 characters or fewer",
    });
  });

  it("accepts 80 characters and trims spaces", () => {
    expect(validateDeckName(`  ${"a".repeat(80)}  `)).toEqual({ ok: true, value: "a".repeat(80) });
  });
});

describe("validateCard", () => {
  it("rejects an empty front with 'Front is required'", () => {
    expect(validateCard("  ", "answer")).toEqual({ ok: false, error: "Front is required" });
  });

  it("rejects an empty back with 'Back is required'", () => {
    expect(validateCard("question", "")).toEqual({ ok: false, error: "Back is required" });
  });

  it("rejects a 201-character back", () => {
    expect(validateCard("question", "a".repeat(201))).toEqual({
      ok: false,
      error: "Back must be 200 characters or fewer",
    });
  });

  it("accepts exactly 200 characters and trims spaces", () => {
    expect(validateCard(` ${"q".repeat(200)} `, " a ")).toEqual({
      ok: true,
      value: { front: "q".repeat(200), back: "a" },
    });
  });
});
