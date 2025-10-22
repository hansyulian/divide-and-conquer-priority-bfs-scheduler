import { createSlice } from "@reduxjs/toolkit";
import type { Resource, Slot, SubSlot } from "~/types";


export type SchedulerState = {
  slotSnapshots: Slot[];
  subSlotSnapshots: SubSlot[];
  resourceSnapshots: Resource[];
}

const initialState: SchedulerState = {
  slotSnapshots: [],
  subSlotSnapshots: [],
  resourceSnapshots: []
}

export const schedulerSlice = createSlice({
  name: "scheduler",
  initialState,
  reducers: {
    setSlotSnapshots(state, action: { payload: Slot[] }) {
      state.slotSnapshots = action.payload;
    },
    setSubSlotSnapshots(state, action: { payload: SubSlot[] }) {
      state.subSlotSnapshots = action.payload;
    },
    setResourceSnapshots(state, action: { payload: Resource[] }) {
      state.resourceSnapshots = action.payload;
    },
  },
});

export const schedulerReducer = schedulerSlice.reducer;
export const schedulerActions = schedulerSlice.actions;