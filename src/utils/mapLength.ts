export function mapLength<ReturnType>(length: number, callback: (index: number) => ReturnType) {
  const result = [];
  for (let i = 0; i < length; i++) {
    result.push(callback(i));
  }
  return result;
}