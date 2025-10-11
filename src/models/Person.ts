export class Person {
  public label: string;
  public index: number; // just for reverse index in the array
  public skillIndexes: number[];
  public sessionIndexes: number[];

  constructor(label: string, index: number, skillIndexes: number[], sessionIndexes: number[]) {
    this.label = label;
    this.index = index;
    this.skillIndexes = skillIndexes;
    this.sessionIndexes = sessionIndexes;
  }

}