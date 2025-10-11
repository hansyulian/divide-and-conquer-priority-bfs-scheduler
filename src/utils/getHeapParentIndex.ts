export function getHeapParentIndex(index: number) {
  return Math.floor((index - 1) / 2);
}