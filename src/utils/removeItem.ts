export function removeItem<T>(array: T[], item: T) {
  return array.filter(element => element !== item);
}