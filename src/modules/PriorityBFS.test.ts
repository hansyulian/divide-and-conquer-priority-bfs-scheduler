import { describe, it, expect } from "vitest";
import { PriorityBFS, type PriorityBFSIdealityIndexRange, type PriorityBFSQueueItem } from "./PriorityBFS";

describe("PriorityBFS.comparator (static)", () => {
  const subSlotWidth = 3;
  const idealityIndexRange: PriorityBFSIdealityIndexRange = { min: 10, max: 100 };

  const makeItem = (partial: Partial<PriorityBFSQueueItem>): PriorityBFSQueueItem => ({
    slotsSubSlotsResourceIndex: [],
    idealityIndex: 0,
    slotIndex: 0,
    subSlotIndex: 0,
    resourceUsageCount: [],
    resourceUsedBySlot: [],
    ...partial,
  });

  it("returns false if both below threshold but A has higher total steps", () => {
    const a = makeItem({ idealityIndex: 5, slotIndex: 2, subSlotIndex: 0 });
    const b = makeItem({ idealityIndex: 5, slotIndex: 1, subSlotIndex: 2 });
    const result = PriorityBFS.comparator(a, b, idealityIndexRange, subSlotWidth);
    expect(result).toBe(false);
  });

  it("returns true if both below threshold but B has higher total steps", () => {
    const a = makeItem({ idealityIndex: 5, slotIndex: 1, subSlotIndex: 2 });
    const b = makeItem({ idealityIndex: 5, slotIndex: 2, subSlotIndex: 0 });
    const result = PriorityBFS.comparator(a, b, idealityIndexRange, subSlotWidth);
    expect(result).toBe(true);
  });

  it("returns true if both below threshold and total steps equal but A has smaller idealityIndex", () => {
    const a = makeItem({ idealityIndex: 3, slotIndex: 1, subSlotIndex: 0 });
    const b = makeItem({ idealityIndex: 4, slotIndex: 1, subSlotIndex: 0 });
    const result = PriorityBFS.comparator(a, b, idealityIndexRange, subSlotWidth);
    expect(result).toBe(true);
  });

  it("returns false if A below and B above the minimum ideality index", () => {
    const a = makeItem({ idealityIndex: 5 });
    const b = makeItem({ idealityIndex: 15 });
    const result = PriorityBFS.comparator(a, b, idealityIndexRange, subSlotWidth);
    expect(result).toBe(false);
  });

  it("returns true if A above and B below the minimum ideality index", () => {
    const a = makeItem({ idealityIndex: 15 });
    const b = makeItem({ idealityIndex: 5 });
    const result = PriorityBFS.comparator(a, b, idealityIndexRange, subSlotWidth);
    expect(result).toBe(true);
  });

  it("returns true if both above threshold and A has smaller idealityIndex", () => {
    const a = makeItem({ idealityIndex: 12 });
    const b = makeItem({ idealityIndex: 20 });
    const result = PriorityBFS.comparator(a, b, idealityIndexRange, subSlotWidth);
    expect(result).toBe(true);
  });

  it("returns false if both above threshold and A has larger idealityIndex", () => {
    const a = makeItem({ idealityIndex: 30 });
    const b = makeItem({ idealityIndex: 20 });
    const result = PriorityBFS.comparator(a, b, idealityIndexRange, subSlotWidth);
    expect(result).toBe(false);
  });

  it("handles edge case when both exactly at minimum ideality index", () => {
    const a = makeItem({ idealityIndex: 10 });
    const b = makeItem({ idealityIndex: 10 });
    const result = PriorityBFS.comparator(a, b, idealityIndexRange, subSlotWidth);
    expect(result).toBe(false); // should be stable, equal priority
  });
});
