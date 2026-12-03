import { createSlice } from "@reduxjs/toolkit";

export const filterSlice = createSlice({
  name: "filter",
  initialState: {
    filterName: "",
  },
  reducers: {
    setFilterName(state, action) {
      state.filterName = action.payload;
    },
  },
});
