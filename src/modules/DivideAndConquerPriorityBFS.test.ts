import { describe, expect, it } from "vitest";
import { DivideAndConquerPriorityBFS } from "./DivideAndConquerPriorityBFS";

describe("DivideAndConqueryPriorityBFS", () => {
  it("Should divide correctly 1", () => {
    // 8 people, 2 people able to play guitar and bass
    // 4 week
    // 4 instrument
    const resourceToSubSlotIndex = [
      [0],
      [0],
      [1, 2],
      [1],
      [2],
      [1, 2],
      [3],
      [3],
    ]
    const slotToResourceIndex = [
      [0, 1, 2, 3, 4, 5, 6, 7],
      [0, 1, 2, 3, 4, 5, 6, 7],
      [0, 1, 2, 3, 4, 5, 6, 7],
      [0, 1, 2, 3, 4, 5, 6, 7],
    ]
    const slotToSubSlotIndex = [
      [1, 1, 1, 1],
      [1, 1, 1, 1],
      [1, 1, 1, 1],
      [1, 1, 1, 1],
    ]
    const dncpbfs = new DivideAndConquerPriorityBFS(resourceToSubSlotIndex, slotToResourceIndex, slotToSubSlotIndex);// 1. Assert Number of Groups
    const dividedGroups = dncpbfs.dividedIndependentGroups;
    expect(dividedGroups).toHaveLength(3); // im lazy to make new test atm
    const solution = dncpbfs.getSolution();
    expect(solution).toEqual([
      [[0], [3], [4], [6]],
      [[1], [2], [5], [7]],
      [[0], [3], [2], [6]],
      [[1], [5], [4], [7]],
    ])
  })
  it("should handle correctly for the sample data", () => {
    const resourceToSubSlotIndex = [
      [0, 1],
      [0, 1],
      [2],
      [2],
      [2],
      [3, 4],
      [3, 4],
      [3, 4],
      [4],
      [4],
      [1],
      [1],
      [0],
      [0],
    ]
    const slotToResourceIndex = [
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14],
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14],
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14],
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14],
    ]
    const slotToSubSlotIndex = [
      [1, 1, 1, 1, 2],
      [1, 1, 2, 1, 2],
      [1, 1, 2, 1, 2],
      [1, 1, 2, 2, 3,],
    ]
    const dncpbfs = new DivideAndConquerPriorityBFS(resourceToSubSlotIndex, slotToResourceIndex, slotToSubSlotIndex);// 1. Assert Number of Groups
    const dividedGroups = dncpbfs.dividedIndependentGroups;
    expect(dividedGroups).toHaveLength(3); // im lazy to make new test atm
    const solution = dncpbfs.getSolution();
    expect(solution).toEqual([
      [[12], [10], [2], [7], [9, 8]],
      [[13], [11], [4, 3], [5], [6, 7]],
      [[0], [1], [2, 3], [6], [5, 8]],
      [[1], [0], [4, 2], [7, 5], [9, 8, 6]],
    ])
    const nextSolution = dncpbfs.getNextSolution();
    expect(nextSolution).toEqual([
      [[12], [10], [2], [7], [9, 8]],
      [[13], [11], [4, 3], [5], [6, 7]],
      [[0], [1], [2, 3], [6], [5, 8]],
      [[1], [10], [4, 2], [7, 5], [9, 8, 6]],
    ])
  })
})
