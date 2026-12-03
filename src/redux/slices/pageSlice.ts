import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { fetchUsers } from "../api/userApi";

const initialState = {
  page: 1,
};
export const pageSlice = createSlice({
  name: "page",
  initialState,
  reducers: {
    setPage(state, action: PayloadAction<number>) {
      state.page = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchUsers.fulfilled, (state) => {
      state.page += 1;
    });
  },
});
