import { useCallback } from "react";
import { useAppSelector } from "./useAppSelector";
import { useAppDispatch } from "./useAppDispatch";
import { schedulerSlice } from "~/redux/schedulerSlice";
import { useSnapshotScheduleCalculator } from "~/contexts/SnapshotScheduleCalculator";

export function useSnapshotScheduleDetails() {
  const slots = useAppSelector(state => state.slot.records)
  const subSlots = useAppSelector(state => state.subSlot.records)
  const resources = useAppSelector(state => state.resource.records)
  const dispatch = useAppDispatch();
  const snapshotScheduleCalculator = useSnapshotScheduleCalculator();

  return useCallback(() => {
    dispatch(schedulerSlice.actions.setSlotSnapshots(
      slots.map(slot => ({ ...slot }))
    ));
    dispatch(schedulerSlice.actions.setSubSlotSnapshots(
      subSlots.map(subSlot => ({ ...subSlot }))
    ));
    dispatch(schedulerSlice.actions.setResourceSnapshots(
      resources.map(resource => ({ ...resource }))
    ));
    snapshotScheduleCalculator.updateCalculation(slots, subSlots, resources);
  }, [dispatch, resources, slots, snapshotScheduleCalculator, subSlots])
}