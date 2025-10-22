
export function typeLocker<Props>() {
  return function <LockedType extends Record<Key, Props>, Key extends string>(lockedType: LockedType) {
    return lockedType;
  }
}
