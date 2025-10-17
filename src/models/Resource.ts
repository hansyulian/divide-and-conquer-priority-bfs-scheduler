export class Resource {
  private _label: string;
  private _index: number; // just for reverse index in the array
  private _subSlotIndexes: number[];
  private _slotIndexes: number[];

  constructor(label: string, index: number, slotIndexes: number[], subSlotIndexes: number[]) {
    this._label = label;
    this._index = index;
    this._slotIndexes = slotIndexes;
    this._subSlotIndexes = subSlotIndexes;
  }

  /**
   * Gets the label of the resource.
   */
  public get label(): string {
    return this._label;
  }

  /**
   * Gets the index of the resource.
   */
  public get index(): number {
    return this._index;
  }

  /**
   * Gets a copy of the slot indices array to prevent external mutation.
   */
  public get slotIndexes(): number[] {
    return [...this._slotIndexes];
  }

  /**
   * Gets a copy of the sub-slot indices array to prevent external mutation.
   */
  public get subSlotIndexes(): number[] {
    return [...this._subSlotIndexes];
  }
}