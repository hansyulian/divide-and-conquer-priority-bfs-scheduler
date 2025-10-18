import { describe, it, expect } from 'vitest';
import { getSecondaryIdealityIndex } from './getSecondaryIdealityIndex';
describe('getSecondaryIdealityIndex', () => {
  it('should return 0 for empty input', () => {
    expect(getSecondaryIdealityIndex([], [])).toBe(0);
  });

  it('case 1', () => {
    const slotSubSlotResourceIndex = [
      [[0]]
    ];
    const resourceSubSlotIndex = [
      [0] // resource 0 affects subslot 0
    ];
    const result = getSecondaryIdealityIndex(slotSubSlotResourceIndex, resourceSubSlotIndex);
    expect(result).toBe(0);
  });
  it('case 2', () => {
    const slotSubSlotResourceIndex = [
      [[0], [1]],
      [[0], [1]],
      [[0], [1]],
      [[0], [1]],
    ];
    const resourceSubSlotIndex = [
      [0, 1],
      [0, 1],
    ];
    const result = getSecondaryIdealityIndex(slotSubSlotResourceIndex, resourceSubSlotIndex);
    expect(result).toBe(50);
  });
  it('case 3', () => {
    const slotSubSlotResourceIndex = [
      [[0], [1]],
      [[1], [0]],
      [[0], [1]],
      [[1], [0]],
    ];
    const resourceSubSlotIndex = [
      [0, 1],
      [0, 1],
    ];
    const result = getSecondaryIdealityIndex(slotSubSlotResourceIndex, resourceSubSlotIndex);
    expect(result).toBe(18);
  });
});
