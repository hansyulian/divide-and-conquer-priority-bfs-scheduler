import { PriorityBFS } from "./PriorityBFS";
import { splitIntersectingGroups } from "~/utils/splitIntersectingGroups";
import { last } from "~/utils/last";

export type DividedIndependentGroup = {
  resourceIndex: number[];  // internal index from real to splitted
  subSlotIndex: number[]; // internal index from real to splitted 
  resourceMap: Record<number, number>;  // internal index from splitted to real
  subSlotMap: Record<number, number>; // internal index from splitted to real
  priorityBFS: PriorityBFS;
  resourceToSubSlotIndex: number[][];
  slotToResourceIndex: number[][];
  slotToSubSlotIndex: number[][];
}

export type SolutionIdealityIndexDetail = {
  value: number;
  min: number;
  max: number;
  breakdowns: {
    value: number;
    min: number;
    max: number
  }[]
}

export class DivideAndConquerPriorityBFS {
  private _resourceToSubSlotIndex: number[][];
  private _slotToResourceIndex: number[][];;
  private _slotToSubSlotIndex: number[][];
  private _solutions: number[][];
  private _dividedIndependentGroups: DividedIndependentGroup[];

  constructor(resourceToSubSlotIndex: number[][], slotToResourceIndex: number[][], slotToSubSlotIndex: number[][]) {
    this._resourceToSubSlotIndex = resourceToSubSlotIndex;
    this._slotToResourceIndex = slotToResourceIndex;
    this._slotToSubSlotIndex = slotToSubSlotIndex;

    const splitsBySubSlots = splitIntersectingGroups(resourceToSubSlotIndex);
    this._dividedIndependentGroups = []
    for (const splitBySubSlot of splitsBySubSlots) {
      const subSlotIndex = [];
      const subSlotMap: Record<number, number> = {};
      for (let i = 0; i < splitBySubSlot.length; i++) {
        subSlotMap[splitBySubSlot[i]] = subSlotIndex.length
        subSlotIndex.push(splitBySubSlot[i]);
      }
      const resourceIndex = [];
      const resourceMap: Record<number, number> = {};
      for (let i = 0; i < resourceToSubSlotIndex.length; i++) {
        const resourceSubSlots = resourceToSubSlotIndex[i];
        if (resourceSubSlots.some(subSlot => splitBySubSlot.includes(subSlot))) {
          resourceMap[i] = resourceIndex.length
          resourceIndex.push(i);
        }
      }
      const internalResourceToSubSlotIndex: number[][] = [];
      const internalSlotToResourceIndex: number[][] = [];
      const internalSlotToSubSlotIndex: number[][] = [];
      for (let i = 0; i < slotToResourceIndex.length; i++) {
        internalSlotToResourceIndex[i] = [];
        internalSlotToSubSlotIndex[i] = [];
        for (let j = 0; j < resourceIndex.length; j++) {
          const realResourceIndex = resourceIndex[j];
          if (slotToResourceIndex[i].includes(realResourceIndex)) {
            internalSlotToResourceIndex[i].push(j);
          }
        }
        for (let j = 0; j < subSlotIndex.length; j++) {
          const realSubSlotIndex = subSlotIndex[j];
          internalSlotToSubSlotIndex[i][j] = slotToSubSlotIndex[i][realSubSlotIndex];
        }
      }
      for (let i = 0; i < resourceIndex.length; i++) {
        const realResourceIndex = resourceIndex[i];
        internalResourceToSubSlotIndex[i] = [];
        for (let j = 0; j < resourceToSubSlotIndex[realResourceIndex].length; j++) {
          const realSubSlotIndex = resourceToSubSlotIndex[realResourceIndex][j];
          internalResourceToSubSlotIndex[i][j] = subSlotMap[realSubSlotIndex];
        }
      }
      this._dividedIndependentGroups.push({
        resourceIndex,
        subSlotIndex,
        resourceMap,
        subSlotMap,
        priorityBFS: new PriorityBFS(internalResourceToSubSlotIndex, internalSlotToResourceIndex, internalSlotToSubSlotIndex),
        resourceToSubSlotIndex: internalResourceToSubSlotIndex,
        slotToResourceIndex: internalSlotToResourceIndex,
        slotToSubSlotIndex: internalSlotToSubSlotIndex,
      })
    }
    this._solutions = [[]];
    for (const dividedIndependentGroup of this._dividedIndependentGroups) {
      dividedIndependentGroup.priorityBFS.getNextSolution();
      this._solutions[0].push(0);
    }
  }

  public getSolution(previousIndex: number = 0): number[][][] | undefined {
    const solutionIndexes = this._solutions[this._solutions.length - 1 - previousIndex];
    if (!solutionIndexes) {
      return undefined;
    }
    const slotToSubSlotToResourceIndex: number[][][] = [];
    for (let solutionIndex = 0; solutionIndex < solutionIndexes.length; solutionIndex++) {   // index of the each current solution, the one to retrieve from Priority BFS solution list
      const dividedIndependentGroup = this._dividedIndependentGroups[solutionIndex];      // the grouping of the divide and conquered component
      const bfsPriorityQueueSolutionIndex = solutionIndexes[solutionIndex];         // real index of the solution in the bfs priority queue
      const bfsSolution = dividedIndependentGroup.priorityBFS.solutions[bfsPriorityQueueSolutionIndex];   // getting the solution
      const bfsSolutionResultMap = bfsSolution.slotsSubSlotsResourceIndex; // need to remap back, the subslot and the resource need to be remapped
      for (let slotIndex = 0; slotIndex < bfsSolutionResultMap.length; slotIndex++) {
        slotToSubSlotToResourceIndex[slotIndex] = slotToSubSlotToResourceIndex[slotIndex] || [];        // initialize the 2D array of subslot - resource list
        for (let subSlotMappedIndex = 0; subSlotMappedIndex < dividedIndependentGroup.subSlotIndex.length; subSlotMappedIndex++) {      // the subSlot is mapped due to the divide and conquer
          const subSlotIndex = dividedIndependentGroup.subSlotIndex[subSlotMappedIndex];
          slotToSubSlotToResourceIndex[slotIndex][subSlotIndex] = [];   // initialize the 1D array for the resource allocation
          for (let k = 0; k < bfsSolutionResultMap[slotIndex][subSlotMappedIndex].length; k++) {
            slotToSubSlotToResourceIndex[slotIndex][subSlotIndex] = bfsSolutionResultMap[slotIndex][subSlotMappedIndex].map(
              resourceMappedIndex => dividedIndependentGroup.resourceIndex[resourceMappedIndex]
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
    this._dividedIndependentGroups[highestPermutationPriority].priorityBFS.getNextSolution();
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

  public get resourceToSubSlotIndex() {
    return this._resourceToSubSlotIndex
  }
  public get slotToSubSlotIndex() {
    return this._slotToSubSlotIndex
  }
  public get slotToResourceIndex() {
    return this._slotToResourceIndex
  }
  public get solutions(): number[][] {
    return this._solutions
  }
  public get dividedIndependentGroups(): DividedIndependentGroup[] {
    return this._dividedIndependentGroups;
  }

  public getIdealityIndexDetail(previousIndex: number = 0) {
    const solutionIndexes = this._solutions[this._solutions.length - 1 - previousIndex];
    if (!solutionIndexes) {
      return undefined;
    }
    const result: SolutionIdealityIndexDetail = {
      value: 0,
      min: 0,
      max: 0,
      breakdowns: []
    }
    for (const solutionIndex of solutionIndexes) {
      const dividedIndependentGroup = this._dividedIndependentGroups[solutionIndex];      // the grouping of the divide and conquered component
      const bfsPriorityQueueSolutionIndex = solutionIndexes[solutionIndex];         // real index of the solution in the bfs priority queue
      const priorityBFS = dividedIndependentGroup.priorityBFS;
      const bfsSolution = dividedIndependentGroup.priorityBFS.solutions[bfsPriorityQueueSolutionIndex];   // getting the solution
      result.value += bfsSolution.idealityIndex;
      result.min += priorityBFS.idealityIndexRange.min;
      result.max += priorityBFS.idealityIndexRange.max;
      result.breakdowns.push({
        value: bfsSolution.idealityIndex,
        min: priorityBFS.idealityIndexRange.min,
        max: priorityBFS.idealityIndexRange.max,
      });
    }
    return result;
  }

}