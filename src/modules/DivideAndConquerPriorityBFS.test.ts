import { describe, expect, it } from "vitest";
import { Resource } from "~/models/Resource";
import { Slot } from "~/models/Slot";
import { SubSlot } from "~/models/SubSlot";
import { DivideAndConquerPriorityBFS } from "./DivideAndConquerPriorityBFS";

describe("DivideAndConqueryPriorityBFS", () => {
  it("Should divide correctly 1", () => {
    // 8 people, 2 people able to play guitar and bass
    // 4 week
    // 4 instrument
    const slots: Slot[] = [
      new Slot("Minggu 1", 0, [1, 1, 1, 1]),
      new Slot("Minggu 2", 1, [1, 1, 1, 1]),
      new Slot("Minggu 3", 2, [1, 1, 1, 1]),
      new Slot("Minggu 4", 3, [1, 1, 1, 1]),
    ]
    const subSlots: SubSlot[] = [
      new SubSlot("Keyboard", 0),
      new SubSlot("Bass", 1),
      new SubSlot("Guitar", 2),
      new SubSlot("Drum", 3)
    ]
    const resources: Resource[] = [
      new Resource("A", 0, [0, 1, 2, 3], [0]),
      new Resource("B", 1, [0, 1, 2, 3], [0]),
      new Resource("C", 2, [0, 1, 2, 3], [1, 2]),
      new Resource("D", 3, [0, 1, 2, 3], [1]),
      new Resource("E", 4, [0, 1, 2, 3], [2]),
      new Resource("F", 5, [0, 1, 2, 3], [1, 2]),
      new Resource("G", 6, [0, 1, 2, 3], [3]),
      new Resource("H", 7, [0, 1, 2, 3], [3]),
    ]
    const dncpbfs = new DivideAndConquerPriorityBFS(resources, slots, subSlots);// 1. Assert Number of Groups
    const dividedGroups = dncpbfs.dividedIndependentGroups;
    expect(dividedGroups).toHaveLength(3); // im lazy to make new test atm
    const solution = dncpbfs.getSolution();
    expect(solution).toEqual([
      [[0], [2], [4], [6]],
      [[0], [2], [4], [6]],
      [[1], [3], [5], [7]],
      [[1], [3], [5], [7]],
    ])
  })
})
