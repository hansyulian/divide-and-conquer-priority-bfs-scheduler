export class Resource {
  public label: string;
  public index: number; // just for reverse index in the array
  public subSlotIndexes: number[];
  public slotIndexes: number[];

  constructor(label: string, index: number, slotIndexes: number[], subSlotIndexes: number[]) {
    this.label = label;
    this.index = index;
    this.slotIndexes = slotIndexes;
    this.subSlotIndexes = subSlotIndexes;
  }

}