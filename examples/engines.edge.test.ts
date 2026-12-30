import { describe, expect, it } from "vitest";
import { gapToBreakEven, sustainabilityScore } from "./engines";

describe("the healthy band includes 0.85 and excludes 0.86", () => {
  it("does not treat a zero gap as underwater", () => {
    expect(sustainabilityScore(0, 0.24)).toBe(35);
    expect(sustainabilityScore(0, 0.25)).toBe(50);
    expect(sustainabilityScore(0, 0.85)).toBe(65);
    expect(sustainabilityScore(0, 0.86)).toBe(50);
    expect(sustainabilityScore(0, 0.95)).toBe(50);
    expect(sustainabilityScore(0, 0.96)).toBe(45);
    expect(gapToBreakEven(10, 10)).toEqual({ ok: true, gap: 0, underwater: false });
  });
});
