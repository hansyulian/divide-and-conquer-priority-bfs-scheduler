import type { PayloadAction } from "@reduxjs/toolkit";

export type MakeLocalRecordsState<DataType> = {
  records: DataType[];
  selectedIndex: number | null;
}

export function makeLocalRecordsInitialState<DataType>(): MakeLocalRecordsState<DataType> {
  return {
    records: [],
    selectedIndex: null
  }
}

export function makeLocalRecordsReducer<DataType>() {
  // type State = WritableDraft<MakeLocalRecordsState<DataType>> ;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  type State = any;
  return {
    setRecords(state: State, action: PayloadAction<DataType[]>) {
      state.records = action.payload;
    },
    setAt(state: State, action: PayloadAction<{ index: number; value: DataType }>) {
      state.records[action.payload.index] = action.payload.value;
    },
    updateAt(state: State, action: PayloadAction<{ index: number; value: Partial<DataType> }>) {
      state.records[action.payload.index] = {
        ...state.records[action.payload.index],
        ...action.payload.value,
      }
    },
    deleteAt(state: State, action: PayloadAction<number>) {
      state.records.splice(action.payload, 1);
    },
    add(state: State, action: PayloadAction<DataType>) {
      state.records.push(action.payload);
    },
    setSelectedIndex(state: State, action: PayloadAction<number | null>) {
      state.selectedIndex = action.payload;
    }
  }
}