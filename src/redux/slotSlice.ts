import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Slot } from "~/types";
import { makeLocalRecordsInitialState, makeLocalRecordsReducer } from "~/utils/localRecordsState";

const initialState = {
  ...makeLocalRecordsInitialState<Slot>(),
  isFormModalVisible: false,
};

export const slotSlice = createSlice({
  name: "slots",
  initialState,
  reducers: {
    ...makeLocalRecordsReducer<Slot>(),
    setFormModalVisible: (state, action: PayloadAction<boolean>) => {
      state.isFormModalVisible = action.payload;
    }
  },
});

export const slotReducer = slotSlice.reducer;
export const slotActions = slotSlice.actions;