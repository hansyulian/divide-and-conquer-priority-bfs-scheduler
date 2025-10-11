import { describe, it, expect } from "vitest";
import { getIdealityIndex } from "./getIdealityIndex";

describe("getIdealityIndex", () => {
  it("returns 0 for an empty array", () => {
    expect(getIdealityIndex([])).toBe(0);
  });

  it("computes sum of squares for positive numbers", () => {
    expect(getIdealityIndex([1, 2, 3])).toBe(1 + 4 + 9);
    expect(getIdealityIndex([5])).toBe(25);
  });

  it("computes correctly for negative numbers", () => {
    // negatives should square to positive
    expect(getIdealityIndex([-1, -2, -3])).toBe(1 + 4 + 9);
  });

  it("handles mixed positive and negative numbers", () => {
    expect(getIdealityIndex([-3, 4])).toBe(9 + 16);
  });

  it("handles zero correctly", () => {
    expect(getIdealityIndex([0, 1, 2])).toBe(0 + 1 + 4);
  });

  it("handles floating point numbers accurately", () => {
    expect(getIdealityIndex([1.5, 2.5])).toBeCloseTo(1.5 ** 2 + 2.5 ** 2, 10);
  });

  it("handles large numbers without overflow", () => {
    const result = getIdealityIndex([1000, 2000, 3000]);
    expect(result).toBe(1000 ** 2 + 2000 ** 2 + 3000 ** 2);
  });

  it("returns a finite number even with decimals and negatives", () => {
    const result = getIdealityIndex([-1.2, 3.4, -5.6]);
    expect(Number.isFinite(result)).toBe(true);
  });
});
