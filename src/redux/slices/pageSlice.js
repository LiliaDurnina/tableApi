import { createSlice } from "@reduxjs/toolkit";
import { fetchUsers } from "../api/userApi";

export const pageSlice = createSlice({
  name: "page",
  initialState: {
    page: 1,
  },
  reducers: {
    setPage(state, action) {
      state.page = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchUsers.fulfilled, (state) => {
      state.page += 1;
    });
  },
});
