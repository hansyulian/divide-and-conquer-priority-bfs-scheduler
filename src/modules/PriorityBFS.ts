import { HeapPriorityQueue } from './HeapPriorityQueue';
import { getIdealityIndexRange } from '~/utils/getIdealityIndexRange';

export type PriorityBFSQueueItem = {
  slotsSubSlotsResourceIndex: number[][][];
  idealityIndex: number;
  slotIndex: number;
  subSlotIndex: number;
  resourceUsageCount: number[];
  resourceUsedBySlot: boolean[][];
}

export type PriorityBFSIdealityIndexRange = {
  min: number;
  max: number;
}

// slot = week
// subSlot = instrument
// resource = person

export class PriorityBFS {
  private heapPriorityQueue: HeapPriorityQueue<PriorityBFSQueueItem>;
  private slotToResourceIndex: number[][];    //people available by week
  private slotToSubSlotIndex: number[][];  // how many of the instrument needed in that week
  private resourceToSubSlotIndex: number[][]; // people's skill list
  private idealityIndexRange: PriorityBFSIdealityIndexRange;
  private subSlotWidth: number;
  private _existingSolution: PriorityBFSQueueItem[];
  private slotToSubSlotToResourceIndex: number[][][];
  private subSlotToResourceMap: { [key: number]: number[] };
  private normalizedSlotToSubSlotIndex: number[][] // in case there is no way to get 2 resource at that time, because only 1 aviable

  constructor(resourceToSubSlotIndex: number[][], slotToResourceIndex: number[][], slotToSubSlotIndex: number[][]) {
    this.heapPriorityQueue = new HeapPriorityQueue<PriorityBFSQueueItem>(this.comparator);
    this.slotToResourceIndex = slotToResourceIndex;
    this.slotToSubSlotIndex = slotToSubSlotIndex;
    this.resourceToSubSlotIndex = resourceToSubSlotIndex;
    this.subSlotWidth = this.slotToSubSlotIndex[0].length;
    this._existingSolution = [];
    this.subSlotToResourceMap = {};
    for (let i = 0; i < resourceToSubSlotIndex.length; i++) {
      const resourceSubSlots = resourceToSubSlotIndex[i];
      for (const subSlot of resourceSubSlots) {
        this.subSlotToResourceMap[subSlot] = this.subSlotToResourceMap[subSlot] || [];
        this.subSlotToResourceMap[subSlot].push(i);
      }
    }
    this.slotToSubSlotToResourceIndex = [];
    for (let slot = 0; slot < slotToSubSlotIndex.length; slot++) {
      this.slotToSubSlotToResourceIndex[slot] = [];
      for (const resource of slotToResourceIndex[slot]) {
        for (const subSlot of resourceToSubSlotIndex[resource]) {
          this.slotToSubSlotToResourceIndex[slot][subSlot] = this.slotToSubSlotToResourceIndex[slot][subSlot] || [];
          this.slotToSubSlotToResourceIndex[slot][subSlot].push(resource);
        }
      }
    }
    const totalSlots = slotToResourceIndex.length;
    this.normalizedSlotToSubSlotIndex = [];
    for (let i = 0; i < this.slotToSubSlotIndex.length; i++) {
      this.normalizedSlotToSubSlotIndex[i] = []
      for (let j = 0; j < this.slotToSubSlotIndex[i].length; j++) {
        this.normalizedSlotToSubSlotIndex[i][j] = Math.min(this.slotToSubSlotIndex[i][j], this.slotToSubSlotToResourceIndex[i][j].length);
      }
    }
    const subSlotHeatmap: number[][] = [];
    for (let i = 0; i < totalSlots; i++) {
      subSlotHeatmap[i] = [];
    }
    for (const slotToSubSlot of this.normalizedSlotToSubSlotIndex) {   // each week
      for (let i = 0; i < slotToSubSlot.length; i++) {   // each slot's resource requirement counter
        const subSlotRequirementValue = slotToSubSlot[i];
        for (let j = 0; j < subSlotRequirementValue; j++) {
          subSlotHeatmap[i][j] = subSlotHeatmap[i][j] || 0;
          subSlotHeatmap[i][j] += 1;
        }
      }
    }
    this.idealityIndexRange = {
      min: 0,
      max: 0,
    };
    for (let i = 0; i < subSlotHeatmap.length; i++) {
      for (let j = 0; j < subSlotHeatmap[i].length; j++) {
        const idealityIndexRange = getIdealityIndexRange(this.resourceToSubSlotIndex.length, subSlotHeatmap[i][j]);
        this.idealityIndexRange.min += idealityIndexRange.min;
        this.idealityIndexRange.max += idealityIndexRange.max;
      }
    }
    this.heapPriorityQueue.add({
      slotsSubSlotsResourceIndex: [],
      idealityIndex: 0,
      slotIndex: 0,
      subSlotIndex: 0,
      resourceUsageCount: [],
      resourceUsedBySlot: [],
    })
  }

  public get exitingSolutions() {
    return this._existingSolution;
  }

  public getNextSolution() {
    let current = this.heapPriorityQueue.pop();
    let found = false;
    while (!found && current) {
      if (current.slotIndex >= this.slotToResourceIndex.length) {
        found = true;
        this._existingSolution.push(current);
        return current;
      }
      const { slotIndex, subSlotIndex, idealityIndex, resourceUsageCount, resourceUsedBySlot, slotsSubSlotsResourceIndex } = current;
      // generating next steps of the BFS
      for (const resource of this.slotToSubSlotToResourceIndex[slotIndex][subSlotIndex]) {
        if (resourceUsedBySlot[slotIndex][resource]) {
          continue;
        };
        const nextResourceUsedBySlot = structuredClone(resourceUsedBySlot);
        nextResourceUsedBySlot[slotIndex] = nextResourceUsedBySlot[slotIndex] || [];
        nextResourceUsedBySlot[slotIndex][resource] = true;
        const nextResourceUsageCount = structuredClone(resourceUsageCount);
        nextResourceUsageCount[resource] = (nextResourceUsageCount[resource] || 0) + 1;
        const nextResourceUsageCountValue = nextResourceUsageCount[resource]
        const nextIdealityIndex = idealityIndex - (nextResourceUsageCountValue - 1) * (nextResourceUsageCountValue - 1) + nextResourceUsageCountValue * nextResourceUsageCountValue;
        const nextSlotsSubSlotsResourceIndex = structuredClone(slotsSubSlotsResourceIndex);
        nextSlotsSubSlotsResourceIndex[slotIndex][subSlotIndex] = nextSlotsSubSlotsResourceIndex[slotIndex][subSlotIndex] || [];
        nextSlotsSubSlotsResourceIndex[slotIndex][subSlotIndex].push(resource);
        const goToNextSubSlot = nextSlotsSubSlotsResourceIndex[slotIndex][subSlotIndex].length === this.normalizedSlotToSubSlotIndex[slotIndex][subSlotIndex];
        const goToNextSlot = goToNextSubSlot && subSlotIndex === this.subSlotWidth - 1;
        const nextSlotIndex = goToNextSlot ? slotIndex + 1 : slotIndex;
        const nextSubSlotIndex = goToNextSubSlot ? subSlotIndex + 1 : subSlotIndex;

        this.heapPriorityQueue.add({
          slotsSubSlotsResourceIndex: nextSlotsSubSlotsResourceIndex,
          idealityIndex: nextIdealityIndex,
          slotIndex: nextSlotIndex,
          subSlotIndex: nextSubSlotIndex,
          resourceUsageCount: nextResourceUsageCount,
          resourceUsedBySlot: nextResourceUsedBySlot,
        });
      }
      current = this.heapPriorityQueue.pop();
    }
    return;
  }

  public comparator(a: PriorityBFSQueueItem, b: PriorityBFSQueueItem) {
    return PriorityBFS.comparator(a, b, this.idealityIndexRange, this.subSlotWidth);
  }

  public static comparator(a: PriorityBFSQueueItem, b: PriorityBFSQueueItem, idealityIndexRange: PriorityBFSIdealityIndexRange, subSlotWidth: number) {
    const hasAPassedMinimumIdealityIndex = a.idealityIndex > idealityIndexRange.min;
    const hasBPassedMinimumIdealityIndex = b.idealityIndex > idealityIndexRange.min;
    // both hasn't passed ideality index
    if (!hasAPassedMinimumIdealityIndex && !hasBPassedMinimumIdealityIndex) {
      const totalStepA = a.slotIndex * subSlotWidth + a.subSlotIndex;
      const totalStepB = b.slotIndex * subSlotWidth + b.subSlotIndex;
      if (totalStepA !== totalStepB) {
        return totalStepB > totalStepA;
      }
      return a.idealityIndex < b.idealityIndex;
    }
    if (hasAPassedMinimumIdealityIndex && !hasBPassedMinimumIdealityIndex) {
      return true;
    }
    if (!hasAPassedMinimumIdealityIndex && hasBPassedMinimumIdealityIndex) {
      return false;
    }
    return a.idealityIndex < b.idealityIndex;
  }
}