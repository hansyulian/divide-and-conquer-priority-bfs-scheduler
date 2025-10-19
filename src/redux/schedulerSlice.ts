import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Resource, Slot, SubSlot } from "~/types";

type SchedulerState = {
  resources: Resource[];
  subSlots: SubSlot[];
  slots: Slot[];
};

const initialState: SchedulerState =
{
  resources: [],
  subSlots: [],
  slots: [],
}
  ;

export const schedulerSlice = createSlice({
  name: "table",
  initialState,
  reducers: {
    // ===== FULL REPLACERS =====
    setResources: (state, action: PayloadAction<Resource[]>) => {
      state.resources = action.payload;
    },
    setSubSlots: (state, action: PayloadAction<SubSlot[]>) => {
      state.subSlots = action.payload;
    },
    setSlots: (state, action: PayloadAction<Slot[]>) => {
      state.slots = action.payload;
    },

    // ===== INDEX UPDATERS =====
    updateResourceAt: (
      state,
      action: PayloadAction<{ index: number; value: Resource }>
    ) => {
      state.resources[action.payload.index] = action.payload.value;
    },
    updateSubSlotAt: (
      state,
      action: PayloadAction<{ index: number; value: SubSlot }>
    ) => {
      state.subSlots[action.payload.index] = action.payload.value;
    },
    updateSlotAt: (
      state,
      action: PayloadAction<{ index: number; value: Slot }>
    ) => {
      state.slots[action.payload.index] = action.payload.value;
    },

    // ===== SPECIFIC FIELD UPDATE (example: update single field without full object) =====

    fillSample: (state) => {
      state.subSlots = [
        { label: "Guitar" },
        { label: "Bass" },
        { label: "Keyboard" },
        { label: "MC" },
        { label: "Singer" },
      ];

      state.resources = [
        { label: "A", slotIndexes: [0, 1, 2, 3], subSlotIndexes: [0, 1] },
        { label: "B", slotIndexes: [0, 1, 2, 3], subSlotIndexes: [0, 1] },
        { label: "C", slotIndexes: [0, 1, 2, 3], subSlotIndexes: [2] },
        { label: "D", slotIndexes: [0, 1, 2, 3], subSlotIndexes: [2] },
        { label: "E", slotIndexes: [0, 1, 2, 3], subSlotIndexes: [2] },
        { label: "F", slotIndexes: [0, 1, 2, 3], subSlotIndexes: [3, 4] },
        { label: "G", slotIndexes: [0, 1, 2, 3], subSlotIndexes: [3, 4] },
        { label: "H", slotIndexes: [0, 1, 2, 3], subSlotIndexes: [3, 4] },
        { label: "I", slotIndexes: [0, 1, 2, 3], subSlotIndexes: [4] },
        { label: "J", slotIndexes: [0, 1, 2, 3], subSlotIndexes: [4] },
        { label: "K", slotIndexes: [0, 1, 2, 3], subSlotIndexes: [1] },
        { label: "L", slotIndexes: [0, 1, 2, 3], subSlotIndexes: [1] },
        { label: "M", slotIndexes: [0, 1, 2, 3], subSlotIndexes: [0] },
        { label: "N", slotIndexes: [0, 1, 2, 3], subSlotIndexes: [0] },
      ];

      state.slots = [
        { label: "Week 1", subSlotsRequirements: [1, 1, 1, 1, 2] },
        { label: "Week 2", subSlotsRequirements: [1, 1, 2, 1, 2] },
        { label: "Week 3", subSlotsRequirements: [1, 1, 2, 1, 2] },
        { label: "Week 4", subSlotsRequirements: [1, 1, 2, 2, 3] },
      ];
    }
  },
});

export const { fillSample, setResources, setSubSlots, setSlots, updateResourceAt, updateSubSlotAt, updateSlotAt } = schedulerSlice.actions;
export const schedulerReducer = schedulerSlice.reducer;
