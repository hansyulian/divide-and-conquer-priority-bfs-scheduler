export type SubSlot = {
  label: string;
}

export type Resource = {
  label: string;
  slotIndexes: number[];
  subSlotIndexes: number[];
}

export type Slot = {
  label: string;
  subSlotsRequirements: number[];
}