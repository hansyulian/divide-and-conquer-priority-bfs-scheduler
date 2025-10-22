import { getSecondaryIdealityIndex } from '~/utils/getSecondaryIdealityIndex';
import { HeapPriorityQueue } from './HeapPriorityQueue';
import { getIdealityIndexRange } from '~/utils/getIdealityIndexRange';

export type PriorityBFSQueueItem = {
  slotsSubSlotsResourceIndex: number[][][];
  idealityIndex: number;
  secondaryIdealityIndex: number;   // used to handle invariation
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
  private _heapPriorityQueue: HeapPriorityQueue<PriorityBFSQueueItem>;
  private _slotToResourceIndex: number[][];    //people available by week
  private _slotToSubSlotIndex: number[][];  // how many of the instrument needed in that week
  private _resourceToSubSlotIndex: number[][]; // people's skill list
  private _idealityIndexRange: PriorityBFSIdealityIndexRange;
  private _subSlotWidth: number;
  private _solutions: PriorityBFSQueueItem[];
  private _slotToSubSlotToResourceIndex: number[][][];
  private _subSlotToResourceMap: { [key: number]: number[] };
  private _normalizedSlotToSubSlotIndex: number[][] // in case there is no way to get 2 resource at that time, because only 1 aviable

  constructor(resourceToSubSlotIndex: number[][], slotToResourceIndex: number[][], slotToSubSlotIndex: number[][]) {

    this._slotToResourceIndex = slotToResourceIndex;
    this._slotToSubSlotIndex = slotToSubSlotIndex;
    this._resourceToSubSlotIndex = resourceToSubSlotIndex;
    this._subSlotWidth = this._slotToSubSlotIndex[0].length;
    this._solutions = [];
    this._subSlotToResourceMap = {};
    for (let i = 0; i < resourceToSubSlotIndex.length; i++) {
      const resourceSubSlots = resourceToSubSlotIndex[i];
      for (const subSlot of resourceSubSlots) {
        this._subSlotToResourceMap[subSlot] = this._subSlotToResourceMap[subSlot] || [];
        this._subSlotToResourceMap[subSlot].push(i);
      }
    }
    this._slotToSubSlotToResourceIndex = [];
    for (let slot = 0; slot < slotToSubSlotIndex.length; slot++) {
      this._slotToSubSlotToResourceIndex[slot] = [];
      for (const resource of slotToResourceIndex[slot]) {
        for (const subSlot of resourceToSubSlotIndex[resource]) {
          this._slotToSubSlotToResourceIndex[slot][subSlot] = this._slotToSubSlotToResourceIndex[slot][subSlot] || [];
          this._slotToSubSlotToResourceIndex[slot][subSlot].push(resource);
        }
      }
    }
    this._normalizedSlotToSubSlotIndex = [];
    for (let i = 0; i < this._slotToSubSlotIndex.length; i++) {
      this._normalizedSlotToSubSlotIndex[i] = []
      let weekCounter = 0;
      for (let j = 0; j < this._slotToSubSlotIndex[i].length; j++) {
        this._normalizedSlotToSubSlotIndex[i][j] = Math.min(this._slotToSubSlotIndex[i][j], this._slotToSubSlotToResourceIndex[i][j].length);
        weekCounter += this._normalizedSlotToSubSlotIndex[i][j];
      }
      while (weekCounter > this._slotToResourceIndex[i].length) {
        let highestIndex = 0;
        for (let j = 0; j < this._slotToSubSlotIndex[i].length; j++) {
          if (this._normalizedSlotToSubSlotIndex[i][j] > this._normalizedSlotToSubSlotIndex[i][highestIndex]) {
            highestIndex = j;
          }
        }
        this._normalizedSlotToSubSlotIndex[i][highestIndex]--;
        weekCounter--;
      }
    }


    // 1st way, it fail 2 dimension ideality, comment out first
    // 1st dimension: each subslot
    // 2nd dimension: the requirement number, 1,2 etc, 2 = how many week exist that require 2 resource for that subslot aka how many weeks need 2 guitarist 
    this._idealityIndexRange = {
      min: 0,
      max: 0,
    };
    const subSlotHeatmap: number[][] = [];
    for (let i = 0; i < this._subSlotWidth; i++) {
      subSlotHeatmap[i] = [];
    }
    for (const slotToSubSlot of this._normalizedSlotToSubSlotIndex) {   // each week, how many instrument(subslot) needed
      for (let i = 0; i < slotToSubSlot.length; i++) {   // looping for each subslot in the week
        const subSlotRequirementValue = slotToSubSlot[i];
        subSlotHeatmap[i] = subSlotHeatmap[i] || [];
        for (let j = 0; j < subSlotRequirementValue; j++) {  // put each value in heatmap // the index = value -1 // aka need 1, put in index 0, need 2 put in index 1
          subSlotHeatmap[i][j] = subSlotHeatmap[i][j] || 0;
          subSlotHeatmap[i][j] += 1;
        }
      }
    }
    const flattenedSubSlotHeatmap: number[] = [];
    for (let i = 0; i < subSlotHeatmap.length; i++) {
      for (let j = 0; j < subSlotHeatmap[i].length; j++) {
        const value = subSlotHeatmap[i][j];
        this._idealityIndexRange.max += value * value;
        flattenedSubSlotHeatmap[j] = flattenedSubSlotHeatmap[j] || 0;
        flattenedSubSlotHeatmap[j] += value;
      }
    }
    // for (let i = 0; i < flattenedSubSlotHeatmap.length; i++) {
    //   const { min } = getIdealityIndexRange(this._resourceToSubSlotIndex.length, flattenedSubSlotHeatmap[i]);
    //   this._idealityIndexRange.min += min;
    // }
    let totalSlots = 0;
    for (let i = 0; i < this._normalizedSlotToSubSlotIndex.length; i++) {
      for (let j = 0; j < this._normalizedSlotToSubSlotIndex[i].length; j++) {
        totalSlots += this._normalizedSlotToSubSlotIndex[i][j];
      }
    }
    this._idealityIndexRange.min = getIdealityIndexRange(this._resourceToSubSlotIndex.length, totalSlots).min;

    this._heapPriorityQueue = new HeapPriorityQueue<PriorityBFSQueueItem>((a, b) => PriorityBFS.comparator(a, b, this._idealityIndexRange, this._subSlotWidth));
    this._heapPriorityQueue.add({
      slotsSubSlotsResourceIndex: [],
      idealityIndex: 0,
      slotIndex: 0,
      subSlotIndex: 0,
      resourceUsageCount: [],
      resourceUsedBySlot: [[]],
      secondaryIdealityIndex: 0,
    })
  }

  public get solutions() {
    return this._solutions;
  }

  public getNextSolution() {
    let current = this._heapPriorityQueue.pop();
    let found = false;
    while (!found && current) {
      const { slotIndex, subSlotIndex, idealityIndex, resourceUsageCount, resourceUsedBySlot, slotsSubSlotsResourceIndex } = current;
      if (slotIndex >= this._slotToResourceIndex.length) {
        found = true;
        this._solutions.push(current);
        return current;
      }
      // generating next steps of the BFS
      for (const resource of this._slotToSubSlotToResourceIndex[slotIndex][subSlotIndex]) {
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
        nextSlotsSubSlotsResourceIndex[slotIndex] = nextSlotsSubSlotsResourceIndex[slotIndex] || [];
        nextSlotsSubSlotsResourceIndex[slotIndex][subSlotIndex] = nextSlotsSubSlotsResourceIndex[slotIndex][subSlotIndex] || [];
        nextSlotsSubSlotsResourceIndex[slotIndex][subSlotIndex].push(resource);
        const goToNextSubSlot = nextSlotsSubSlotsResourceIndex[slotIndex][subSlotIndex].length === this._normalizedSlotToSubSlotIndex[slotIndex][subSlotIndex];
        const goToNextSlot = goToNextSubSlot && subSlotIndex === this._subSlotWidth - 1;
        const nextSlotIndex = goToNextSlot ? slotIndex + 1 : slotIndex;
        const nextSubSlotIndex = goToNextSlot ? 0 : (goToNextSubSlot ? subSlotIndex + 1 : subSlotIndex);
        const nextSecondaryIdealityIndex = getSecondaryIdealityIndex(nextSlotsSubSlotsResourceIndex, this._resourceToSubSlotIndex);
        if (goToNextSlot && nextSlotIndex !== this._slotToResourceIndex.length) {
          nextResourceUsedBySlot[nextSlotIndex] = [];
        }

        this._heapPriorityQueue.add({
          slotsSubSlotsResourceIndex: nextSlotsSubSlotsResourceIndex,
          idealityIndex: nextIdealityIndex,
          slotIndex: nextSlotIndex,
          subSlotIndex: nextSubSlotIndex,
          resourceUsageCount: nextResourceUsageCount,
          resourceUsedBySlot: nextResourceUsedBySlot,
          secondaryIdealityIndex: nextSecondaryIdealityIndex,
        });
      }
      current = this._heapPriorityQueue.pop();
    }
    return;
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
      if (a.idealityIndex !== b.idealityIndex) {
        return a.idealityIndex > b.idealityIndex;
      }
      return a.secondaryIdealityIndex > b.secondaryIdealityIndex
    }
    if (hasAPassedMinimumIdealityIndex && !hasBPassedMinimumIdealityIndex) {
      return true;
    }
    if (!hasAPassedMinimumIdealityIndex && hasBPassedMinimumIdealityIndex) {
      return false;
    }
    if (a.secondaryIdealityIndex !== b.secondaryIdealityIndex) {
      return a.secondaryIdealityIndex < b.secondaryIdealityIndex
    }
    return a.idealityIndex < b.idealityIndex;
  }


  /** Returns the computed slot → subSlot → resource mapping */
  public get slotToSubSlotToResourceIndex() {
    return this._slotToSubSlotToResourceIndex;
  }

  /** Returns the normalized slot → subSlot index limits (after applying availability constraints) */
  public get normalizedSlotToSubSlotIndex() {
    return this._normalizedSlotToSubSlotIndex;
  }

  /** Returns the reverse map of subSlot → resources capable of that subSlot */
  public get subSlotToResourceMap() {
    return this._subSlotToResourceMap;
  }

  /** Returns the computed ideality index range (min/max) */
  public get idealityIndexRange() {
    return this._idealityIndexRange;
  }

  /** Returns the slot → resource index input mapping (for validation) */
  public get slotToResourceIndex() {
    return this._slotToResourceIndex;
  }

  /** Returns the resource → subSlot index input mapping (for validation) */
  public get resourceToSubSlotIndex() {
    return this._resourceToSubSlotIndex;
  }

  /** Returns the slot → subSlot requirement input mapping (for validation) */
  public get slotToSubSlotIndex() {
    return this._slotToSubSlotIndex;
  }

  /** Returns the computed subSlot width (number of subSlots per slot) */
  public get subSlotWidth() {
    return this._subSlotWidth;
  }

  /** Returns the internal BFS queue instance (for inspection or mocking in tests) */
  public get heapPriorityQueue() {
    return this._heapPriorityQueue;
  }
}