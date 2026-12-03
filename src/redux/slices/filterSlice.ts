import type { PayloadAction } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  filterName: "",
};
export const filterSlice = createSlice({
  name: "filter",
  initialState,
  reducers: {
    setFilterName(state, action: PayloadAction<string>) {
      state.filterName = action.payload;
    },
  },
});
