
// repeatableUniqueElementCount: the count of the member used
// uniqueSlotCount: number of the session needed
export function getIdealityIndexRange(repeatableUniqueElementCount: number, uniqueSlotsCount: number) {
  const div = Math.floor(uniqueSlotsCount / repeatableUniqueElementCount)
  const modulo = uniqueSlotsCount % repeatableUniqueElementCount
  const max = uniqueSlotsCount * uniqueSlotsCount;
  const min = (repeatableUniqueElementCount - modulo) * div * div + modulo * (div + 1) * (div + 1);

  return {
    min: Math.max(uniqueSlotsCount, min),
    max
  }
} 