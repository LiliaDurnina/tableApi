import { createSlice } from "@reduxjs/toolkit";
import type { UserState } from "../../types";
import { fetchUsers } from "../api/userApi";

const initialState: UserState = {
  loading: false,
  error: null,
  users: [],
};
export const userSlice = createSlice({
  name: "users",
  initialState,

  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchUsers.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchUsers.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message ?? null;
    });
    builder.addCase(fetchUsers.fulfilled, (state, action) => {
      state.loading = false;
      state.error = null;
      state.users = [...state.users, ...action.payload];
    });
  },
});
