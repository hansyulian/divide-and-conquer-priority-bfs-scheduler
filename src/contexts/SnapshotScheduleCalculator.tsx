/* eslint-disable react-refresh/only-export-components */

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useAppSelector } from "~/hooks/useAppSelector";
import { DivideAndConquerPriorityBFS } from "~/modules/DivideAndConquerPriorityBFS";

interface SnapshotScheduleCalculatorContextType {
  dncPriorityBFS?: DivideAndConquerPriorityBFS;
  calculateNextSolution?: () => void;
  solution?: number[][][];
  calculatedIdealityValueIndex: number;
}

export const SnapshotScheduleCalculatorContext =
  createContext<SnapshotScheduleCalculatorContextType>({
    calculatedIdealityValueIndex: 0,
  });

export const SnapshotScheduleCalculatorProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [dncPriorityBFS, setDncPriorityBFS] =
    useState<DivideAndConquerPriorityBFS>();
  const [solution, setSolution] = useState<number[][][]>();
  const slotSnapshots = useAppSelector(
    (state) => state.scheduler.slotSnapshots
  );
  const subSlotSnapshots = useAppSelector(
    (state) => state.scheduler.subSlotSnapshots
  );
  const resourceSnapshots = useAppSelector(
    (state) => state.scheduler.resourceSnapshots
  );

  useEffect(() => {
    if (
      slotSnapshots.length === 0 ||
      subSlotSnapshots.length === 0 ||
      resourceSnapshots.length === 0
    ) {
      return;
    }
    const resourceToSubSlotIndex = resourceSnapshots.map((resource) => {
      return [...resource.subSlotIndexes];
    });
    const slotToSubSlotIndex = slotSnapshots.map((slot) => {
      return [...slot.subSlotsRequirements];
    });
    const slotToResourceIndex: number[][] = [];
    for (let i = 0; i < resourceSnapshots.length; i++) {
      const resource = resourceSnapshots[i];
      for (const slotIndex of resource.slotIndexes) {
        if (!slotToResourceIndex[slotIndex]) {
          slotToResourceIndex[slotIndex] = [];
        }
        slotToResourceIndex[slotIndex].push(i);
      }
    }
    const divideAndConquerPriorityBFS = new DivideAndConquerPriorityBFS(
      resourceToSubSlotIndex,
      slotToResourceIndex,
      slotToSubSlotIndex
    );
    setDncPriorityBFS(divideAndConquerPriorityBFS);
    setSolution(divideAndConquerPriorityBFS.getSolution());
  }, [resourceSnapshots, slotSnapshots, subSlotSnapshots]);

  const calculateNextSolution = () => {
    const nextSolution = dncPriorityBFS?.getNextSolution();
    setSolution(nextSolution);
  };

  const calculatedIdealityValueIndex = useMemo(() => {
    const detail = dncPriorityBFS?.getIdealityIndexDetail();
    if (!dncPriorityBFS || !detail) {
      return 0;
    }
    const range = detail.max - detail.min;
    return ((detail.max - detail.value) / range) * 100;
  }, [dncPriorityBFS]);

  return (
    <SnapshotScheduleCalculatorContext.Provider
      value={{
        dncPriorityBFS,
        calculateNextSolution,
        solution,
        calculatedIdealityValueIndex,
      }}
    >
      {children}
    </SnapshotScheduleCalculatorContext.Provider>
  );
};

export const useSnapshotScheduleCalculator = () => {
  const context = useContext(SnapshotScheduleCalculatorContext);
  if (!context)
    throw new Error(
      "useSnapshotScheduleCalculator must be used within SnapshotScheduleCalculatorProvider"
    );
  return context;
};
