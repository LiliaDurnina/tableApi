import { createSlice } from "@reduxjs/toolkit";
import { fetchUsers } from "../api/userApi";

export const userSlice = createSlice({
  name: "users",
  initialState: {
    loading: false,
    error: null,
    users: [],
  },

  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchUsers.pending, (state) => {
      console.log("4561111");
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchUsers.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message;
    });
    builder.addCase(fetchUsers.fulfilled, (state, action) => {
      state.loading = false;
      state.error = null;
      state.users = [...state.users, ...action.payload];
    });
  },
});
