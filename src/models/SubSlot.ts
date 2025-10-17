export class SubSlot {
  private _label: string;
  private _index: number;

  constructor(label: string, index: number) {
    this._label = label;
    this._index = index;
  }

  /**
   * Gets the label of the sub-slot.
   */
  public get label(): string {
    return this._label;
  }

  /**
   * Gets the index of the sub-slot.
   */
  public get index(): number {
    return this._index;
  }
}