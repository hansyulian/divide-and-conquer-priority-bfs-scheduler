import { HeapPriorityQueue } from "./HeapPriorityQueue";
import { describe, expect, it } from 'vitest';

// --- Utility comparators ---
const minComparator = (a: number, b: number) => a > b; // true if b < a
const maxComparator = (a: number, b: number) => a < b; // true if b > a
describe("HeapPriorityQueue", () => {
  it("should behave as a max-heap when comparator is (a, b) => a < b", () => {
    const heap = new HeapPriorityQueue<number>((a, b) => a < b);

    heap.add(5);
    heap.add(1);
    heap.add(10);
    heap.add(7);
    heap.add(3);

    expect(heap.size).toBe(5);
    expect(heap.peek()).toBe(10);

    expect(heap.pop()).toBe(10);
    expect(heap.pop()).toBe(7);
    expect(heap.pop()).toBe(5);
    expect(heap.pop()).toBe(3);
    expect(heap.pop()).toBe(1);
    expect(heap.pop()).toBeUndefined();
    expect(heap.size).toBe(0);
  });

  it("should behave as a min-heap when comparator is (a, b) => a > b", () => {
    const heap = new HeapPriorityQueue<number>((a, b) => a > b);

    [5, 1, 10, 7, 3].forEach((n) => heap.add(n));

    expect(heap.size).toBe(5);
    expect(heap.peek()).toBe(1);

    expect(heap.pop()).toBe(1);
    expect(heap.pop()).toBe(3);
    expect(heap.pop()).toBe(5);
    expect(heap.pop()).toBe(7);
    expect(heap.pop()).toBe(10);
    expect(heap.pop()).toBeUndefined();
  });

  it("should handle popping from an empty heap safely", () => {
    const heap = new HeapPriorityQueue<number>((a, b) => a < b);
    expect(heap.pop()).toBeUndefined();
    expect(heap.peek()).toBeUndefined();
    expect(heap.size).toBe(0);
  });

  it("should maintain heap property after multiple adds and pops", () => {
    const heap = new HeapPriorityQueue<number>((a, b) => a < b);

    const numbers = [10, 20, 15, 30, 40, 5, 7];
    numbers.forEach((n) => heap.add(n));

    const results: number[] = [];
    while (heap.size > 0) {
      results.push(heap.pop()!);
    }

    // Max-heap → should be sorted descending
    expect(results).toEqual([...numbers].sort((a, b) => b - a));
  });

  it("should support objects with custom comparator", () => {
    interface Task {
      name: string;
      priority: number;
    }

    const heap = new HeapPriorityQueue<Task>((a, b) => a.priority < b.priority);

    heap.add({ name: "low", priority: 1 });
    heap.add({ name: "medium", priority: 5 });
    heap.add({ name: "high", priority: 10 });

    expect(heap.peek()?.name).toBe("high");
    expect(heap.pop()?.name).toBe("high");
    expect(heap.pop()?.name).toBe("medium");
    expect(heap.pop()?.name).toBe("low");
  });

  it("should correctly update size after add and pop operations", () => {
    const heap = new HeapPriorityQueue<number>((a, b) => a < b);

    heap.add(2);
    heap.add(8);
    heap.add(1);
    expect(heap.size).toBe(3);

    heap.pop();
    expect(heap.size).toBe(2);

    heap.pop();
    heap.pop();
    expect(heap.size).toBe(0);
  });


  it("should handle adding and popping in ascending order (min-heap)", () => {
    const pq = new HeapPriorityQueue(minComparator);
    pq.add(5);
    pq.add(2);
    pq.add(8);
    pq.add(1);
    pq.add(3);

    expect(pq.size).toBe(5);
    expect(pq.pop()).toBe(1);
    expect(pq.pop()).toBe(2);
    expect(pq.pop()).toBe(3);
    expect(pq.pop()).toBe(5);
    expect(pq.pop()).toBe(8);
    expect(pq.pop()).toBeUndefined();
  });

  it("should handle adding and popping in descending order (max-heap)", () => {
    const pq = new HeapPriorityQueue(maxComparator);
    [5, 1, 10, 3, 7].forEach(n => pq.add(n));

    expect(pq.pop()).toBe(10);
    expect(pq.pop()).toBe(7);
    expect(pq.pop()).toBe(5);
    expect(pq.pop()).toBe(3);
    expect(pq.pop()).toBe(1);
    expect(pq.pop()).toBeUndefined();
  });

  it("should handle popping from an empty heap safely", () => {
    const pq = new HeapPriorityQueue(minComparator);
    expect(pq.pop()).toBeUndefined();
    expect(pq.peek()).toBeUndefined();
    expect(pq.size).toBe(0);
  });

  it("should handle a single element correctly", () => {
    const pq = new HeapPriorityQueue(minComparator);
    pq.add(42);
    expect(pq.peek()).toBe(42);
    expect(pq.pop()).toBe(42);
    expect(pq.pop()).toBeUndefined();
    expect(pq.size).toBe(0);
  });

  it("should maintain correct order after many mixed operations", () => {
    const pq = new HeapPriorityQueue(minComparator);
    [10, 4, 7, 2, 9].forEach(n => pq.add(n));
    expect(pq.pop()).toBe(2);
    pq.add(1);
    pq.add(6);
    expect(pq.pop()).toBe(1);
    expect(pq.pop()).toBe(4);
    expect(pq.pop()).toBe(6);
    expect(pq.pop()).toBe(7);
    expect(pq.pop()).toBe(9);
    expect(pq.pop()).toBe(10);
    expect(pq.pop()).toBeUndefined();
  });

  it("should handle duplicate values properly", () => {
    const pq = new HeapPriorityQueue(minComparator);
    pq.add(5);
    pq.add(5);
    pq.add(5);
    expect(pq.pop()).toBe(5);
    expect(pq.pop()).toBe(5);
    expect(pq.pop()).toBe(5);
    expect(pq.pop()).toBeUndefined();
  });

  it("should not crash when popping until empty repeatedly", () => {
    const pq = new HeapPriorityQueue(maxComparator);
    [3, 1, 4].forEach(n => pq.add(n));

    expect(() => {
      pq.pop();
      pq.pop();
      pq.pop();
      pq.pop(); // extra pop beyond empty
      pq.pop(); // and again
    }).not.toThrow();
  });

  it("should maintain heap validity internally after multiple adds and pops", () => {
    const pq = new HeapPriorityQueue(minComparator);
    const values = [9, 2, 7, 3, 5, 1, 8, 6, 4];
    values.forEach(v => pq.add(v));

    const popped = [];
    while (pq.size > 0) {
      popped.push(pq.pop());
    }

    // ensure sorted ascending for min-heap
    expect(popped).toEqual([...values].sort((a, b) => a - b));
  });

  it("should handle right-child-only case correctly (internal edge)", () => {
    const pq = new HeapPriorityQueue(minComparator);
    pq.add(1);
    pq.add(2);
    pq.add(3);
    pq.pop(); // remove root
    // should not crash or misbehave when only right child exists
    expect(pq.pop()).toBe(2);
    expect(pq.pop()).toBe(3);
  });

  it("should work with custom object comparator", () => {
    type Job = { id: string; priority: number };
    const pq = new HeapPriorityQueue<Job>((a, b) => a.priority > b.priority);

    pq.add({ id: "a", priority: 3 });
    pq.add({ id: "b", priority: 1 });
    pq.add({ id: "c", priority: 2 });

    expect(pq.pop()).toEqual({ id: "b", priority: 1 });
    expect(pq.pop()).toEqual({ id: "c", priority: 2 });
    expect(pq.pop()).toEqual({ id: "a", priority: 3 });
  });
});
