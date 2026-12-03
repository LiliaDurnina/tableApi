import type { RootState } from "../../app/store";

export const selectUsersState = (state: RootState) => state.users;
export const selectPageState = (state: RootState) => state.page;
