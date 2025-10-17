export class Slot {
  private _label: string;
  private _index: number; // just for reverse index in the array
  private _subSlotRequirements: number[];

  constructor(label: string, index: number, subSlotRequirements: number[]) {
    this._label = label;
    this._index = index;
    this._subSlotRequirements = subSlotRequirements;
  }

  /**
   * Gets the label of the slot.
   */
  public get label(): string {
    return this._label;
  }

  /**
   * Gets the index of the slot.
   */
  public get index(): number {
    return this._index;
  }

  /**
   * Gets a copy of the sub-slot requirements array to prevent external mutation.
   */
  public get subSlotRequirements(): number[] {
    return [...this._subSlotRequirements];
  }
}