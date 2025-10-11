
// repeatableUniqueElementCount: the count of the member used
// uniqueSlotCount: number of the session needed
export function getIdealityIndexRange(repeatableUniqueElementCount: number, uniqueSlotsCount: number) {
  const div = Math.floor(uniqueSlotsCount / repeatableUniqueElementCount)
  const modulo = uniqueSlotsCount % repeatableUniqueElementCount
  const max = uniqueSlotsCount * uniqueSlotsCount;
  const moreRepeatingElementCount = modulo;
  const moreRepeatingElementIntensity = div + 1;
  const lessRepeatingElementCount = uniqueSlotsCount - modulo;
  const lessRepeatingElementIntensity = div;
  const min = moreRepeatingElementCount * moreRepeatingElementIntensity * moreRepeatingElementIntensity + lessRepeatingElementCount * lessRepeatingElementIntensity * lessRepeatingElementIntensity



  return {
    min: Math.max(uniqueSlotsCount, min),
    max
  }
} 