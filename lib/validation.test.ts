import { describe, expect, it } from "vitest";
import { validateDeckName } from "./validation";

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
