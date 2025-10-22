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
      const manualRange = { min: 6, max: 8 };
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
        resourceUsedBySlot: [[]],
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
      secondaryIdealityIndex: 0,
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

    it("returns false if both below threshold and total steps equal but A has smaller idealityIndex", () => {
      const a = makeItem({ idealityIndex: 3, slotIndex: 1, subSlotIndex: 0 });
      const b = makeItem({ idealityIndex: 4, slotIndex: 1, subSlotIndex: 0 });
      const result = PriorityBFS.comparator(a, b, idealityIndexRange, subSlotWidth);
      expect(result).toBe(false);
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

  describe("PriorityBFS.getNextSolution", () => {
    it("test case 1: ideal, 8 people, 2 week, 4 instruments", () => {
      // people to instrument skill
      const resourceToSubSlotIndex = [
        [0], [1], [2], [3], [0], [1], [2], [3],
      ];
      // in that week, who are available
      const slotToResourceIndex = [
        [0, 1, 2, 3, 4, 5, 6, 7],
        [0, 1, 2, 3, 4, 5, 6, 7],
      ];
      // in that week, how many instrument required
      const slotToSubSlotIndex = [
        [1, 1, 1, 1],
        [1, 1, 1, 1],
      ];

      const priorityBfs = new PriorityBFS(
        resourceToSubSlotIndex,
        slotToResourceIndex,
        slotToSubSlotIndex
      );

      // --- First Solution (already established) ---
      const result = priorityBfs.getNextSolution();
      const expected = {
        slotsSubSlotsResourceIndex: [
          [[0], [1], [2], [3]],
          [[4], [5], [6], [7]]
        ],
        idealityIndex: 8,
        slotIndex: 2,
        subSlotIndex: 0,
        secondaryIdealityIndex: 0,
        resourceUsageCount: [1, 1, 1, 1, 1, 1, 1, 1],
        // Correcting from 'null' to 'undefined' based on your latest information
        resourceUsedBySlot: [
          [true, true, true, true],
          [undefined, undefined, undefined, undefined, true, true, true, true],
        ]
      };
      expect(result).toEqual(expected);

      // --- Second Solution (New Test Case) ---
      const result2 = priorityBfs.getNextSolution();

      const expected2 = {
        slotsSubSlotsResourceIndex: [
          [[0], [1], [2], [7]], // Slot 0 assignments: Person 0, 1, 2, 7
          [[4], [5], [6], [3]]  // Slot 1 assignments: Person 4, 5, 6, 3
        ],
        idealityIndex: 8,
        slotIndex: 2,
        subSlotIndex: 0,
        secondaryIdealityIndex: 0,
        resourceUsageCount: [1, 1, 1, 1, 1, 1, 1, 1],
        // The exact logged structure for resourceUsedBySlot
        resourceUsedBySlot: [
          // Slot 0: People 0, 1, 2, 7 used. People 3, 4, 5, 6 available (undefined/false)
          [true, true, true, undefined, undefined, undefined, undefined, true],
          // Slot 1: People 3, 4, 5, 6 used. People 0, 1, 2, 7 available (undefined/false)
          [undefined, undefined, undefined, true, true, true, true]
        ]
      };

      expect(result2).toEqual(expected2);
    });
    it("test case 2: 2 people, 4 week, 1 instruments", () => {
      // people to instrument skill
      const resourceToSubSlotIndex = [
        [0], [0],
      ];
      // in that week, who are available
      const slotToResourceIndex = [
        [0, 1],
        [0, 1],
        [0, 1],
        [0, 1],
      ];
      // in that week, how many instrument required
      const slotToSubSlotIndex = [
        [1],
        [1],
        [1],
        [1],
      ];

      const priorityBfs = new PriorityBFS(
        resourceToSubSlotIndex,
        slotToResourceIndex,
        slotToSubSlotIndex
      );

      // --- First Solution (already established) ---
      const result = priorityBfs.getNextSolution();
      const expected = {
        slotsSubSlotsResourceIndex: [
          [[0]],
          [[1]],
          [[0]],
          [[1]],
        ],
        idealityIndex: 8,
        slotIndex: 4,
        subSlotIndex: 0,
        secondaryIdealityIndex: 0,
        resourceUsageCount: [2, 2],
        // Correcting from 'null' to 'undefined' based on your latest information
        resourceUsedBySlot: [
          [true],
          [undefined, true],
          [true],
          [undefined, true],
        ]
      };
      expect(result).toEqual(expected);

    });
    it("test case 3: 4 people, 4 week, 2 instruments, intersecting", () => {
      // people to instrument skill
      const resourceToSubSlotIndex = [
        [0, 1],
        [0],
        [1],
        [0, 1]
      ];
      // in that week, who are available
      const slotToResourceIndex = [
        [0, 1, 2, 3],
        [0, 1, 2, 3],
        [0, 1, 2, 3],
        [0, 1, 2, 3],
      ];
      // in that week, how many instrument required
      const slotToSubSlotIndex = [
        [1, 1],
        [1, 1],
        [1, 1],
        [1, 1],
      ];

      const priorityBfs = new PriorityBFS(
        resourceToSubSlotIndex,
        slotToResourceIndex,
        slotToSubSlotIndex
      );

      // --- First Solution (already established) ---
      const result = priorityBfs.getNextSolution();
      const expected = {
        slotsSubSlotsResourceIndex: [
          [[1], [2]],
          [[0], [3]],
          [[1], [0]],
          [[3], [2]],
        ],
        idealityIndex: 16,
        slotIndex: 4,
        subSlotIndex: 0,
        secondaryIdealityIndex: 1,
        resourceUsageCount: [2, 2, 2, 2],
        // Correcting from 'null' to 'undefined' based on your latest information
        resourceUsedBySlot: [
          [undefined, true, true],
          [true, undefined, undefined, true],
          [true, true],
          [undefined, undefined, true, true],
        ]
      };
      expect(result).toEqual(expected);

    });
    it("test case 4: 2 people, 4 week, 2 instruments, intersecting, with one week require 2 on both", () => {
      // people to instrument skill
      const resourceToSubSlotIndex = [
        [0, 1],
        [0, 1]
      ];
      // in that week, who are available
      const slotToResourceIndex = [
        [0, 1],
        [0, 1],
        [0, 1],
        [0, 1],
      ];
      // in that week, how many instrument required
      const slotToSubSlotIndex = [
        [1, 1],
        [2, 2],
        [1, 1],
        [1, 1],
      ];

      const priorityBfs = new PriorityBFS(
        resourceToSubSlotIndex,
        slotToResourceIndex,
        slotToSubSlotIndex
      );
      expect(priorityBfs.normalizedSlotToSubSlotIndex).toEqual([
        [1, 1],
        [1, 1],
        [1, 1],
        [1, 1],
      ])
      expect(priorityBfs.idealityIndexRange.min).toEqual(32);
      expect(priorityBfs.idealityIndexRange.max).toEqual(32);
      const result = priorityBfs.getNextSolution();
      const expected = {
        slotsSubSlotsResourceIndex: [
          [[0], [1],],
          [[1], [0],],
          [[0], [1],],
          [[1], [0],],
        ],
        idealityIndex: 32,
        secondaryIdealityIndex: 18,
        slotIndex: 4,
        subSlotIndex: 0,
        resourceUsageCount: [4, 4],
        // Correcting from 'null' to 'undefined' based on your latest information
        resourceUsedBySlot: [
          [true, true],
          [true, true],
          [true, true],
          [true, true],
        ]
      };
      expect(result).toEqual(expected);
    })
    it("test case 5: 5 people, 4 week, 2 instruments, intersecting", () => {
      // people to instrument skill
      const resourceToSubSlotIndex = [
        [0, 1],
        [0, 1],
        [0, 1],
        [1],
        [1]
      ];
      // in that week, who are available
      const slotToResourceIndex = [
        [0, 1, 2, 3, 4],
        [0, 1, 2, 3, 4],
        [0, 1, 2, 3, 4],
        [0, 1, 2, 3, 4],
      ];
      // in that week, how many instrument required
      const slotToSubSlotIndex = [
        [1, 2],
        [1, 2],
        [1, 2],
        [2, 3],
      ];
      const priorityBfs = new PriorityBFS(
        resourceToSubSlotIndex,
        slotToResourceIndex,
        slotToSubSlotIndex
      );
      expect(priorityBfs.normalizedSlotToSubSlotIndex).toEqual([
        [1, 2],
        [1, 2],
        [1, 2],
        [2, 3],
      ])
      expect(priorityBfs.idealityIndexRange.min).toEqual(40);
      expect(priorityBfs.idealityIndexRange.max).toEqual(50);
      const result = priorityBfs.getNextSolution();
      const expected = {
        slotsSubSlotsResourceIndex: [
          [[2], [4, 3],],
          [[0], [1, 2],],
          [[1], [0, 3],],
          [[2, 0], [4, 3, 1],],
        ],
        idealityIndex: 40,
        secondaryIdealityIndex: 13,
        slotIndex: 4,
        subSlotIndex: 0,
        resourceUsageCount: [3, 3, 3, 3, 2],
        // Correcting from 'null' to 'undefined' based on your latest information
        resourceUsedBySlot: [
          [undefined, undefined, true, true, true],
          [true, true, true],
          [true, true, undefined, true,],
          [true, true, true, true, true],
        ]
      };
      expect(result).toEqual(expected);
    })
  })
})