
// dimension 1 is the person
// dimension 2 is the person's skills
// result is an array split based on the divisible group of dimension 2's intersecting values
export function splitIntersectingGroups(indexValue: number[][]) {
  const intersectionList: number[][] = [];
  for (const row of indexValue) {
    if (row.length === 0) {
      continue; // dont register yourself if you have no skill, asshole!
    }
    const firstElement = row[0];
    if (!intersectionList[firstElement]) {
      intersectionList[firstElement] = [firstElement];
    }
    const firstElementIntersection = intersectionList[firstElement];
    for (let i = 1; i < row.length; i++) {
      const element = row[i];
      if (!intersectionList[element]) {
        intersectionList[element] = [element];
      }
      const missingElements = [];
      for (let j = 0; j < intersectionList[element].length; j++) {
        const elementIntersection = intersectionList[element][j];
        // if exist, means merged, just continue to the next one
        if (firstElementIntersection.includes(elementIntersection)) {
          continue;
        }
        missingElements.push(elementIntersection);
      }
      for (const missingElement of missingElements) {
        firstElementIntersection.push(missingElement);
        intersectionList[missingElement] = firstElementIntersection;
      }
    }
  }
  const result = [];
  for (let i = 0; i < intersectionList.length; i++) {
    const intersection = intersectionList[i];
    if (!intersection) {
      continue;
    }
    let isTheSmallestInGroup = true;
    for (let j = 0; j < intersection.length && isTheSmallestInGroup; j++) {
      if (intersection[j] < i) {
        isTheSmallestInGroup = false;
      }
    }
    if (isTheSmallestInGroup) {
      result.push(intersection);
    }
  }
  return result;
}