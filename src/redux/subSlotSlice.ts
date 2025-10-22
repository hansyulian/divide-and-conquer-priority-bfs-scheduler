import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { SubSlot } from "~/types";
import { makeLocalRecordsInitialState, makeLocalRecordsReducer } from "~/utils/localRecordsState";

const initialState = {
  ...makeLocalRecordsInitialState<SubSlot>(),
  isFormModalVisible: false,

};

export const subSlotSlice = createSlice({
  name: "subSlots",
  initialState,
  reducers: {
    ...makeLocalRecordsReducer<SubSlot>(),
    setFormModalVisible: (state, action: PayloadAction<boolean>) => {
      state.isFormModalVisible = action.payload;
    }
  },
});

export const subSlotReducer = subSlotSlice.reducer;
export const subSlotActions = subSlotSlice.actions;