import { describe, it, expect } from "vitest";
import { splitIntersectingGroups } from "~/utils/splitIntersectingGroups";

describe("splitIntersectingGroups", () => {
  it("should merge directly intersecting groups", () => {
    const result = splitIntersectingGroups([[0, 1], [1, 2]]);
    expect(result).toEqual([[0, 1, 2]]);
  });

  it("should merge chained intersecting groups", () => {
    const result = splitIntersectingGroups([[0, 1], [2, 3], [1, 2]]);
    // 0–1–2–3 are all connected
    expect(result).toEqual([[0, 1, 2, 3]]);
  });

  it("should keep disjoint groups separate", () => {
    const result = splitIntersectingGroups([[0, 1], [2, 3], [4, 5]]);
    expect(result).toEqual([[0, 1], [2, 3], [4, 5]]);
  });

  it("should merge large overlapping chains correctly", () => {
    const result = splitIntersectingGroups([
      [0, 1, 2],
      [2, 3],
      [3, 4],
      [10, 11],
      [11, 12]
    ]);
    expect(result).toEqual([
      [0, 1, 2, 3, 4],
      [10, 11, 12],
    ]);
  });

  it("should handle single-element groups", () => {
    const result = splitIntersectingGroups([[0], [1], [2]]);
    expect(result).toEqual([[0], [1], [2]]);
  });

  it("should merge groups with overlapping subranges", () => {
    const result = splitIntersectingGroups([
      [0, 1, 2],
      [2, 3, 4],
      [4, 5]
    ]);
    expect(result).toEqual([[0, 1, 2, 3, 4, 5]]);
  });

  it("should ignore duplicates inside the same group", () => {
    const result = splitIntersectingGroups([[0, 0, 1, 1], [1, 2]]);
    expect(result).toEqual([[0, 1, 2]]);
  });

  it("should handle sparse index values", () => {
    const result = splitIntersectingGroups([[10, 20], [30, 40]]);
    expect(result).toEqual([[10, 20], [30, 40]]);
  });

  it("should merge sparse overlapping indices correctly", () => {
    const result = splitIntersectingGroups([[10, 20], [20, 30], [40]]);
    expect(result).toEqual([[10, 20, 30], [40]]);
  });

  it("should handle empty input gracefully", () => {
    const result = splitIntersectingGroups([]);
    expect(result).toEqual([]);
  });

  it("should handle rows with empty arrays", () => {
    const result = splitIntersectingGroups([[1, 2], [], [2, 3]]);
    expect(result).toEqual([[1, 2, 3]]);
  });

  it("should not duplicate identical group references", () => {
    const input = [[0, 1], [1, 0], [0, 1]];
    const result = splitIntersectingGroups(input);
    expect(result).toEqual([[0, 1]]);
  });
});
