import { configureStore } from "@reduxjs/toolkit";
import { resourceReducer } from "./resourceSlice";
import { slotReducer } from "./slotSlice";
import { subSlotReducer } from "./subSlotSlice";
import { schedulerReducer } from "./schedulerSlice";

export const store = configureStore({
  reducer: {
    resource: resourceReducer,
    slot: slotReducer,
    subSlot: subSlotReducer,
    scheduler: schedulerReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
