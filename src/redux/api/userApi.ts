import { createAsyncThunk } from "@reduxjs/toolkit";
import { UserApi } from "../../api/userApi";
import type { ApiInfo, User } from "../../types";

export const fetchUsers = createAsyncThunk<Array<User>, ApiInfo>(
  "users/fetchUsers",
  async (info: ApiInfo): Promise<Array<User>> => UserApi(info),
);
