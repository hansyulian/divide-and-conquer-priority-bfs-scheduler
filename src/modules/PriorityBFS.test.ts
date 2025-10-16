import { describe, it, expect } from "vitest";
import { PriorityBFS, type PriorityBFSIdealityIndexRange, type PriorityBFSQueueItem } from "./PriorityBFS";

describe("PriorityBFS", () => {

  describe('PriorityBFS constructor', () => {
    it('should correctly build all internal indexes and initial state', () => {
      // --- Setup simple mock data ---
      // 3 resources (people), 2 slots (weeks), 2 subslots (instruments)
      const resourceToSubSlotIndex = [
        [0, 1], // person 0 can play subSlot 0 and 1
        [1],    // person 1 can play subSlot 1
        [0]     // person 2 can play subSlot 0
      ];

      const slotToResourceIndex = [
        [0, 1], // week 0 has person 0, 1 available
        [1, 2]  // week 1 has person 1, 2 available
      ];

      const slotToSubSlotIndex = [
        [1, 1], // week 0 needs 1 subSlot 0, 1 subSlot 1
        [2, 1]  // week 1 needs 2 of subSlot 0, 1 of subSlot 1
      ];

      // --- Construct the BFS instance ---
      const bfs = new PriorityBFS(resourceToSubSlotIndex, slotToResourceIndex, slotToSubSlotIndex);

      // --- 1. SubSlotToResourceMap ---
      expect(bfs.subSlotToResourceMap).toEqual({
        0: [0, 2],
        1: [0, 1],
      });

      // --- 2. SlotToSubSlotToResourceIndex ---
      // For each slot, map subSlots to available resources that can do it
      expect(bfs.slotToSubSlotToResourceIndex).toEqual([
        // Slot 0: people 0,1
        [
          [0],    // subSlot 0 → person 0
          [0, 1], // subSlot 1 → persons 0,1
        ],
        // Slot 1: people 1,2
        [
          [2],    // subSlot 0 → person 2
          [1],    // subSlot 1 → person 1
        ]
      ]);

      // --- 3. NormalizedSlotToSubSlotIndex ---
      // Clamp slotToSubSlotIndex by available people who can perform that subSlot
      expect(bfs.normalizedSlotToSubSlotIndex).toEqual([
        [1, 1], // week 0 stays same
        [1, 1], // week 1 subSlot 0 reduced from 2 → 1, since only 1 resource (2) can do it
      ]);

      // --- 4. IdealityIndexRange ---
      // Compute manually (you can cross-check with real getIdealityIndexRange)
      const manualRange = { min: 4, max: 8 };
      expect(bfs.idealityIndexRange).toEqual(manualRange);

      // --- 5. Subslot width ---
      expect(bfs.subSlotWidth).toBe(2);

      // --- 6. Initial heap priority queue state ---
      const queueItems = bfs.heapPriorityQueue.heap; // If your HeapPriorityQueue exposes toArray()
      expect(queueItems.length).toBe(1);
      expect(queueItems[0]).toMatchObject({
        slotsSubSlotsResourceIndex: [],
        idealityIndex: 0,
        slotIndex: 0,
        subSlotIndex: 0,
        resourceUsageCount: [],
        resourceUsedBySlot: [],
      });
    });

    it('should handle edge cases where no subSlots available', () => {
      const resourceToSubSlotIndex = [[0]];
      const slotToResourceIndex = [[0]];
      const slotToSubSlotIndex = [[1]];

      const bfs = new PriorityBFS(resourceToSubSlotIndex, slotToResourceIndex, slotToSubSlotIndex);

      expect(bfs.subSlotToResourceMap).toEqual({ 0: [0] });
      expect(bfs.normalizedSlotToSubSlotIndex).toEqual([[1]]);
      expect(bfs.subSlotWidth).toBe(1);
      expect(bfs.idealityIndexRange.min).toBeGreaterThan(0);
      expect(bfs.idealityIndexRange.max).toBeGreaterThanOrEqual(bfs.idealityIndexRange.min);
    });
  });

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
})