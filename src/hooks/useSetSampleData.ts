import { useCallback } from "react";
import { useAppDispatch } from "./useAppDispatch";
import { resourceActions } from "~/redux/resourceSlice";
import { slotActions } from "~/redux/slotSlice";
import { subSlotActions } from "~/redux/subSlotSlice";

export function useSetSampleData() {
  const dispatch = useAppDispatch();

  return useCallback(() => {
    dispatch(resourceActions.setRecords([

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
    ]))
    dispatch(slotActions.setRecords([
      { label: "Week 1", subSlotsRequirements: [1, 1, 1, 1, 2] },
      { label: "Week 2", subSlotsRequirements: [1, 1, 2, 1, 2] },
      { label: "Week 3", subSlotsRequirements: [1, 1, 2, 1, 2] },
      { label: "Week 4", subSlotsRequirements: [1, 1, 2, 2, 3] },
    ]))
    dispatch(subSlotActions.setRecords([
      { label: "Guitar" },
      { label: "Bass" },
      { label: "Keyboard" },
      { label: "MC" },
      { label: "Singer" },
    ]))
  }, [dispatch])

}