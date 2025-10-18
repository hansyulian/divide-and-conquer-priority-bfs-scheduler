export function getSecondaryIdealityIndex(slotSubSlotResourceIndex: number[][][], resourceSubSlotIndex: number[][]) {
  let result = 0;
  const valueToVerticalOccurence: boolean[][] = [];
  const valueToHorizontalCounter: number[][] = [];
  for (let i = 0; i < slotSubSlotResourceIndex.length; i++) {
    const subSlotResourceIndex = slotSubSlotResourceIndex[i];
    for (let j = 0; j < subSlotResourceIndex.length; j++) {
      const resourceIndex = subSlotResourceIndex[j];
      for (let k = 0; k < resourceIndex.length; k++) {
        const resource = resourceIndex[k];
        valueToHorizontalCounter[resource] = valueToHorizontalCounter[resource] || [];
        valueToHorizontalCounter[resource][j] = valueToHorizontalCounter[resource][j] || 0;
        valueToHorizontalCounter[resource][j] += 1;
        valueToVerticalOccurence[resource] = valueToVerticalOccurence[resource] || [];
        valueToVerticalOccurence[resource][i] = true;
      }
    }
  }
  // continuous occurence = bad
  for (let i = 0; i < valueToVerticalOccurence.length; i++) {
    const verticalOccurence = valueToVerticalOccurence[i];
    let counter = 0;
    for (let j = 1; j < verticalOccurence?.length || 0; j++) {
      if (verticalOccurence[j] === verticalOccurence[j - 1] && verticalOccurence[j] === true) {
        counter += 1;
      } else {
        result += counter * counter;
        counter = 0;
      }
    }
    result += counter * counter;
  }
  for (let i = 0; i < valueToHorizontalCounter.length; i++) {
    const horizontalOccurence = valueToHorizontalCounter[i];
    if (!horizontalOccurence) {
      continue;
    }
    let min = Number.POSITIVE_INFINITY;
    let max = Number.NEGATIVE_INFINITY;
    const resourceSubSlots = resourceSubSlotIndex[i];
    for (let j = 0; j < resourceSubSlots.length; j++) {
      const subSlot = resourceSubSlots[j];
      const subSlotResourceValue = horizontalOccurence[subSlot] || 0;
      min = Math.min(min, subSlotResourceValue);
      max = Math.max(max, subSlotResourceValue);
    }
    const delta = max - min;
    result += delta * delta;
  }
  return result;
}