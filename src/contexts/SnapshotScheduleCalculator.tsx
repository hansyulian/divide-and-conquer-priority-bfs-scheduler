/* eslint-disable react-refresh/only-export-components */

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { DivideAndConquerPriorityBFS } from "~/modules/DivideAndConquerPriorityBFS";
import type { Resource, Slot, SubSlot } from "~/types";

interface SnapshotScheduleCalculatorContextType {
  dncPriorityBFS?: DivideAndConquerPriorityBFS;
  calculateNextSolution?: () => void;
  solution?: number[][][];
  calculatedIdealityValueIndex: number;
  updateCalculation: (
    slots: Slot[],
    subSlots: SubSlot[],
    resources: Resource[]
  ) => void;
}

export const SnapshotScheduleCalculatorContext =
  createContext<SnapshotScheduleCalculatorContextType>({
    calculatedIdealityValueIndex: 0,
    updateCalculation: () => {},
  });

export const SnapshotScheduleCalculatorProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [dncPriorityBFS, setDncPriorityBFS] =
    useState<DivideAndConquerPriorityBFS>();
  const [solution, setSolution] = useState<number[][][]>();

  const updateCalculation = useCallback(
    (
      slotSnapshots: Slot[],
      subSlotSnapshots: SubSlot[],
      resourceSnapshots: Resource[]
    ) => {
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
    },
    []
  );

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
        updateCalculation,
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
