import { describe, it, expect } from "vitest";
import { getIdealityIndexRange } from "./getIdealityIndexRange";

describe("getIdealityIndexRange", () => {
  it("case 1", () => {
    const result = getIdealityIndexRange(3, 6);
    expect(result).toEqual({ min: 12, max: 36 });
  });

  it("case 2", () => {
    const result = getIdealityIndexRange(3, 7);
    expect(result).toEqual({ min: 17, max: 49 });
  });

  it("case 3", () => {
    const result = getIdealityIndexRange(5, 2);
    expect(result).toEqual({ min: 2, max: 4 });
  });

  it("case 4", () => {
    const result = getIdealityIndexRange(4, 4);
    expect(result).toEqual({ min: 4, max: 16 });
  });

  it("case 5", () => {
    const result = getIdealityIndexRange(4, 5);
    expect(result).toEqual({ min: 7, max: 25 });
  });

  it("case 6", () => {
    const result = getIdealityIndexRange(3, 10);
    expect(result).toEqual({ min: 34, max: 100 });
  });

  it("case 7", () => {
    const result = getIdealityIndexRange(20, 10);
    expect(result).toEqual({ min: 10, max: 100 });
  });

  it("case 8", () => {
    const result = getIdealityIndexRange(1, 1);
    expect(result).toEqual({ min: 1, max: 1 });
  });

  it("case 9", () => {
    const result = getIdealityIndexRange(1, 5);
    expect(result).toEqual({ min: 25, max: 25 });
  });

  it("case 10", () => {
    const result = getIdealityIndexRange(2, 4);
    expect(result).toEqual({ min: 8, max: 16 });
  });

});
