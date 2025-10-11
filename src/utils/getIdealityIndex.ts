export function getIdealityIndex(uniqueElementOccurences: number[]) {
  let total = 0;
  for (const value of uniqueElementOccurences) {
    total += value * value;
  }
  return total;
}