import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Resource } from "~/types";
import { makeLocalRecordsInitialState, makeLocalRecordsReducer } from "~/utils/localRecordsState";

const initialState = {
  ...makeLocalRecordsInitialState<Resource>(),
  isFormModalVisible: false,
};

export const resourceSlice = createSlice({
  name: "resources",
  initialState,
  reducers: {
    ...makeLocalRecordsReducer<Resource>(),
    setFormModalVisible: (state, action: PayloadAction<boolean>) => {
      state.isFormModalVisible = action.payload;
    }
  },
});

export const resourceReducer = resourceSlice.reducer;
export const resourceActions = resourceSlice.actions;