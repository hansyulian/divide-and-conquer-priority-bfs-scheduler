import { describe, it, expect } from "vitest";
import { getIdealityIndexRange } from "./getIdealityIndexRange";

describe("getIdealityIndexRange", () => {
  it("should calculate correct min and max when evenly divisible", () => {
    // 6 slots, 3 members -> div=2, mod=0
    // min = 0*(3^2) + 6*(2^2) = 0 + 24 = 24
    // max = 36
    const result = getIdealityIndexRange(3, 6);
    expect(result).toEqual({ min: 24, max: 36 });
  });

  it("should calculate correct min and max when not evenly divisible", () => {
    // 7 slots, 3 members -> div=2, mod=1
    // min = 1*(3^2) + (7-1)*(2^2) = 9 + 24 = 33
    // max = 49
    const result = getIdealityIndexRange(3, 7);
    expect(result).toEqual({ min: 33, max: 49 });
  });

  it("should handle more members than slots (div=0 case)", () => {
    // 2 slots, 5 members -> div=0, mod=2
    // min = 2*(1^2) + (2-2)*(0^2) = 2
    // max = 4
    const result = getIdealityIndexRange(5, 2);
    expect(result).toEqual({ min: 2, max: 4 });
  });

  it("should handle equal members and slots", () => {
    // 4 slots, 4 members -> div=1, mod=0
    // min = 0*(2^2) + 4*(1^2) = 4
    // max = 16
    const result = getIdealityIndexRange(4, 4);
    expect(result).toEqual({ min: 4, max: 16 });
  });

  it("should handle equal members and slots 2", () => {
    const result = getIdealityIndexRange(4, 5);
    expect(result).toEqual({ min: 8, max: 25 });
  });

  it("should correctly calculate with uneven division (larger remainder)", () => {
    // 10 slots, 3 members -> div=3, mod=1
    // min = 1*(4^2) + (10-1)*(3^2) = 16 + 81 = 97
    // max = 100
    const result = getIdealityIndexRange(3, 10);
    expect(result).toEqual({ min: 97, max: 100 });
  });

  it("should clamp min to be at least uniqueSlotsCount", () => {
    // 10 slots, 20 members -> div=0, mod=10
    // min = 10*(1^2) + (10-10)*(0^2) = 10
    // max = 100
    const result = getIdealityIndexRange(20, 10);
    expect(result).toEqual({ min: 10, max: 100 });
  });

  it("should handle minimal input correctly", () => {
    // 1 slot, 1 member -> div=1, mod=0
    // min = 0*(2^2) + 1*(1^2) = 1
    // max = 1
    const result = getIdealityIndexRange(1, 1);
    expect(result).toEqual({ min: 1, max: 1 });
  });

  it("should handle one member and many slots", () => {
    // 5 slots, 1 member -> div=5, mod=0
    // min = 0*(6^2) + 5*(5^2) = 125
    // max = 25
    // min gets clamped to max(5,125)=125
    const result = getIdealityIndexRange(1, 5);
    expect(result).toEqual({ min: 125, max: 25 });
  });

  it("should return integers only", () => {
    const { min, max } = getIdealityIndexRange(5, 11);
    expect(Number.isInteger(min)).toBe(true);
    expect(Number.isInteger(max)).toBe(true);
  });

});
