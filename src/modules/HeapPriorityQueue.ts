import { getHeapParentIndex } from "~/utils/getHeapParentIndex";


export type HeapPriorityQueueComparator<T> = (a: T, b: T) => boolean; // if true, means b is higher than a;

export class HeapPriorityQueue<DataType> {
  private heap: DataType[] = [];
  private comparator: HeapPriorityQueueComparator<DataType>;
  private _counter: number;

  constructor(comparator: (a: DataType, b: DataType) => boolean) {
    this.comparator = comparator;
    this._counter = 0;
  }

  public add(element: DataType): void {
    this.heap.push(element);
    let checkIndex = this.heap.length - 1;
    while (checkIndex > 0 && this.comparator(this.heap[getHeapParentIndex(checkIndex)], element)) {
      const heapParentIndex = getHeapParentIndex(checkIndex); // just to save some calculation power
      this.heap[checkIndex] = this.heap[heapParentIndex];
      this.heap[heapParentIndex] = element;
      checkIndex = heapParentIndex;
    }
    this._counter += 1;
  }

  public pop(): DataType | undefined {
    if (this.heap.length === 0) {
      return;
    }
    if (this.heap.length === 1) {
      return this.heap.pop();
    }
    const result = this.heap[0];
    this.heap[0] = this.heap[this.heap.length - 1];
    this.heap.pop();
    let currentIndex = 0;
    while (currentIndex < (this.heap.length - 1) / 2) {
      const leftChildIndex = 2 * currentIndex + 1;
      const rightChildIndex = 2 * currentIndex + 2;
      let nextIndex = leftChildIndex;

      if (rightChildIndex < this.heap.length && this.comparator(this.heap[leftChildIndex], this.heap[rightChildIndex])) {
        nextIndex = rightChildIndex;
      }
      if (this.comparator(this.heap[currentIndex], this.heap[nextIndex],)) {
        const temp = this.heap[currentIndex];
        this.heap[currentIndex] = this.heap[nextIndex];
        this.heap[nextIndex] = temp;
        currentIndex = nextIndex;
      } else {
        break;
      }
    }

    return result;
  }

  public peek(): DataType | undefined {
    return this.heap[0];
  }

  public get size(): number {
    return this.heap.length;
  }

  public get counter(): number {
    return this._counter;
  }

}