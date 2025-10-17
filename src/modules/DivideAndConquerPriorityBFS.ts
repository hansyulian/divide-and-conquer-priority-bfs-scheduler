import type { Resource } from "~/models/Resource";
import type { Slot } from "~/models/Slot";
import type { SubSlot } from "~/models/SubSlot";
import { PriorityBFS } from "./PriorityBFS";
import { splitIntersectingGroups } from "~/utils/splitIntersectingGroups";
import { last } from "~/utils/last";

export type DividedIndependentGroup = {
  subSlotIndexes: number[];
  resources: Resource[];
  priorityBFS: PriorityBFS;
  resourceToSubSlotIndex: number[][];
  slotToResourceIndex: number[][];
  slotToSubSlotIndex: number[][];
}

export class DivideAndConquerPriorityBFS {
  private _resources: Resource[];
  private _slots: Slot[];
  private _subSlots: SubSlot[];
  private _solutions: number[][];
  private _dividedIndependentGroups: DividedIndependentGroup[];

  constructor(resources: Resource[], slots: Slot[], subSlots: SubSlot[]) {
    this._resources = [...resources];
    this._slots = [...slots];
    this._subSlots = [...subSlots];
    this._resources.sort((a, b) => a.index - b.index);
    this._slots.sort((a, b) => a.index - b.index);
    this._subSlots.sort((a, b) => a.index - b.index);

    const resourceToSubSlotIndex: number[][] = resources.map((record =>
      [...record.subSlotIndexes]
    ));
    const splitsBySubSlots = splitIntersectingGroups(resourceToSubSlotIndex);
    this._dividedIndependentGroups = []
    for (const splitBySubSlot of splitsBySubSlots) {
      const resourcesForGroup = this._resources.filter((record) => record.subSlotIndexes.some(subSlotIndex => splitBySubSlot.includes(subSlotIndex)));
      const slotToResourceIndex: number[][] = [];
      const resourceToSubSlotIndex: number[][] = [];
      for (let i = 0; i < resourcesForGroup.length; i++) {
        const resource = resourcesForGroup[i];
        for (const slotIndex of resource.slotIndexes) {
          slotToResourceIndex[slotIndex] = slotToResourceIndex[slotIndex] || [];
          slotToResourceIndex[slotIndex].push(i);
        }
        resourceToSubSlotIndex[i] = [];
        for (const subSlotIndex of resource.subSlotIndexes) {
          resourceToSubSlotIndex[i].push(splitBySubSlot.indexOf(subSlotIndex))
        }
      }
      const slotToSubSlotIndex: number[][] = [];
      for (let i = 0; i < this._slots.length; i++) {
        slotToSubSlotIndex[i] = [];
        for (let j = 0; j < splitBySubSlot.length; j++) {
          slotToSubSlotIndex[i][j] = this._slots[i].subSlotRequirements[splitBySubSlot[j]];
        }
      }

      this._dividedIndependentGroups.push({
        subSlotIndexes: splitBySubSlot,
        resources: resourcesForGroup,
        slotToResourceIndex,
        resourceToSubSlotIndex,
        slotToSubSlotIndex,
        priorityBFS: new PriorityBFS(resourceToSubSlotIndex, slotToResourceIndex, slotToSubSlotIndex)
      });
    }
    this._solutions = [[]];
    for (const dividedIndependentGroup of this._dividedIndependentGroups) {
      dividedIndependentGroup.priorityBFS.getNextSolution();
      this._solutions[0].push(0);
    }
  }

  public getSolution(previousIndex: number = 0): number[][][] | undefined {
    const solution = this._solutions[this._solutions.length - 1 - previousIndex];
    if (!solution) {
      return undefined;
    }
    const slotToSubSlotToResourceIndex: number[][][] = [];
    for (let solutionIndex = 0; solutionIndex < solution.length; solutionIndex++) {   // index of the each current solution, the one to retrieve from Priority BFS solution list
      const dividedIndependentGroup = this._dividedIndependentGroups[solutionIndex];      // the grouping of the divide and conquered component
      const bfsPriorityQueueSolutionIndex = solution[solutionIndex];         // real index of the solution in the bfs priority queue
      const bfsSolution = dividedIndependentGroup.priorityBFS.solutions[bfsPriorityQueueSolutionIndex];   // getting the solution
      const bfsSolutionResultMap = bfsSolution.slotsSubSlotsResourceIndex; // need to remap back, the subslot and the resource need to be remapped
      for (let slotIndex = 0; slotIndex < bfsSolutionResultMap.length; slotIndex++) {
        slotToSubSlotToResourceIndex[slotIndex] = slotToSubSlotToResourceIndex[slotIndex] || [];        // initialize the 2D array of subslot - resource list
        for (let subSlotMappedIndex = 0; subSlotMappedIndex < dividedIndependentGroup.subSlotIndexes.length; subSlotMappedIndex++) {      // the subSlot is mapped due to the divide and conquer
          const subSlotIndex = dividedIndependentGroup.subSlotIndexes[subSlotMappedIndex];
          slotToSubSlotToResourceIndex[slotIndex][subSlotIndex] = [];   // initialize the 1D array for the resource allocation
          for (let k = 0; k < bfsSolutionResultMap[slotIndex][subSlotMappedIndex].length; k++) {
            slotToSubSlotToResourceIndex[slotIndex][subSlotIndex] = bfsSolutionResultMap[slotIndex][subSlotMappedIndex].map(
              resourceFilteredIndex => dividedIndependentGroup.resources[resourceFilteredIndex].index // map back the resource 
            );
          }
        }
      }
    }
    return slotToSubSlotToResourceIndex;
  }

  public getNextSolution(): number[][][] | undefined {
    let highestPermutationPriority = 0;
    for (let i = 1; i < this._dividedIndependentGroups.length; i++) {
      const dividedIndependentGroup = this._dividedIndependentGroups[i];
      if (DivideAndConquerPriorityBFS.compare(this._dividedIndependentGroups[highestPermutationPriority], dividedIndependentGroup)) {
        highestPermutationPriority = i;
      }
    }
    const nextSolution = [...last(this._solutions)];
    nextSolution[highestPermutationPriority]++;
    this._solutions.push(nextSolution)
    return this.getSolution();
  }

  // true = b is higher priority than a
  // false = a is higher priority than b
  public static compare(a: DividedIndependentGroup, b: DividedIndependentGroup): boolean {
    const aSolution = last(a.priorityBFS.solutions);
    const bSolution = last(b.priorityBFS.solutions);
    if (aSolution.idealityIndex > bSolution.idealityIndex) {
      return true;
    }
    if (aSolution.idealityIndex < bSolution.idealityIndex) {
      return false;
    }
    if (a.priorityBFS.solutions.length > b.priorityBFS.solutions.length) {
      return true;
    }
    if (a.priorityBFS.solutions.length < b.priorityBFS.solutions.length) {
      return false;
    }
    return false;
  }

  /**
     * Gets a copy of the internal array of resources.
     */
  public get resources(): Resource[] {
    return [...this._resources];
  }

  /**
   * Gets a copy of the internal array of slots.
   */
  public get slots(): Slot[] {
    return [...this._slots];
  }

  /**
   * Gets a copy of the internal array of sub-slots.
   */
  public get subSlots(): SubSlot[] {
    return [...this._subSlots];
  }

  /**
   * Gets a copy of the internal solutions matrix (array of component solution indices).
   */
  public get solutions(): number[][] {
    // Returns a deep copy of the first layer, but only a shallow copy of inner arrays
    return this._solutions.map(s => [...s]);
  }

  /**
   * Gets the array of divided independent groups.
   */
  public get dividedIndependentGroups(): DividedIndependentGroup[] {
    // A shallow copy of the array of objects
    return [...this._dividedIndependentGroups];
  }
}