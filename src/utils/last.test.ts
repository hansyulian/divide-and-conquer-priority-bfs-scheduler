import { describe, test, expect } from "vitest";
import { last } from "./last";

describe('last', () => {
  // Test case 1: Standard array of numbers
  test('should return the last element of a numeric array', () => {
    const array = [1, 2, 3, 4, 5];
    expect(last(array)).toBe(5);
  });

  // Test case 2: Array of strings
  test('should return the last element of a string array', () => {
    const array = ['apple', 'banana', 'cherry'];
    expect(last(array)).toBe('cherry');
  });

  // Test case 3: Array containing a single element
  test('should return the only element in a single-element array', () => {
    const array = ['solo'];
    expect(last(array)).toBe('solo');
  });

  // Test case 4: Array of objects (using complex type T)
  test('should return the last object in an array of objects', () => {
    const objArray = [{ id: 1 }, { id: 2 }, { id: 3 }];
    const result = last(objArray);
    expect(result).toEqual({ id: 3 });
    // Check if it returns the exact object reference
    expect(result).toBe(objArray[2]);
  });

  // Test case 5: Empty array (Handles the runtime exception: 'undefined' access)
  test('should return undefined for an empty array', () => {
    const emptyArray: unknown[] = [];
    expect(last(emptyArray)).toBeUndefined();
  });
});