export class Slot {
  public label: string;
  public index: number; // just for reverse index in the array
  public subSlotRequirementIndexes: number[];

  constructor(label: string, index: number, skillRequirementIndexes: number[]) {
    this.label = label;
    this.index = index;
    this.subSlotRequirementIndexes = skillRequirementIndexes;
  }

}