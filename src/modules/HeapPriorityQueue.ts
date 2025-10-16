import { getHeapParentIndex } from "~/utils/getHeapParentIndex";


export type HeapPriorityQueueComparator<T> = (a: T, b: T) => boolean; // if true, means b is higher than a;

export class HeapPriorityQueue<DataType> {
  private _heap: DataType[] = [];
  private comparator: HeapPriorityQueueComparator<DataType>;
  private _counter: number;

  constructor(comparator: (a: DataType, b: DataType) => boolean) {
    this.comparator = comparator;
    this._counter = 0;
  }

  public add(element: DataType): void {
    this._heap.push(element);
    let checkIndex = this._heap.length - 1;
    while (checkIndex > 0 && this.comparator(this._heap[getHeapParentIndex(checkIndex)], element)) {
      const heapParentIndex = getHeapParentIndex(checkIndex); // just to save some calculation power
      this._heap[checkIndex] = this._heap[heapParentIndex];
      this._heap[heapParentIndex] = element;
      checkIndex = heapParentIndex;
    }
    this._counter += 1;
  }

  public pop(): DataType | undefined {
    if (this._heap.length === 0) {
      return;
    }
    if (this._heap.length === 1) {
      return this._heap.pop();
    }
    const result = this._heap[0];
    this._heap[0] = this._heap[this._heap.length - 1];
    this._heap.pop();
    let currentIndex = 0;
    while (currentIndex < (this._heap.length - 1) / 2) {
      const leftChildIndex = 2 * currentIndex + 1;
      const rightChildIndex = 2 * currentIndex + 2;
      let nextIndex = leftChildIndex;

      if (rightChildIndex < this._heap.length && this.comparator(this._heap[leftChildIndex], this._heap[rightChildIndex])) {
        nextIndex = rightChildIndex;
      }
      if (this.comparator(this._heap[currentIndex], this._heap[nextIndex],)) {
        const temp = this._heap[currentIndex];
        this._heap[currentIndex] = this._heap[nextIndex];
        this._heap[nextIndex] = temp;
        currentIndex = nextIndex;
      } else {
        break;
      }
    }

    return result;
  }

  public peek(): DataType | undefined {
    return this._heap[0];
  }

  public get size(): number {
    return this._heap.length;
  }

  public get counter(): number {
    return this._counter;
  }

  public get heap(): DataType[] {
    return this._heap;
  }

}