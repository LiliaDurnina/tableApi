import type { User } from "./User";

export type UserState = {
  loading: boolean;
  error: string | null;
  users: Array<User>;
};
