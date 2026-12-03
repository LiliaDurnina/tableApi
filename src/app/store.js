import { configureStore } from "@reduxjs/toolkit";
import { filterSlice, pageSlice, userSlice } from "../redux/slices";

export const store = configureStore({
  reducer: {
    users: userSlice.reducer,
    filter: filterSlice.reducer,
    page: pageSlice.reducer,
  },
});
