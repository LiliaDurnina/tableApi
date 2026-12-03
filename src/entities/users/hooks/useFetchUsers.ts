import { useEffect } from "react";
import { fetchUsers } from "../../../redux/api/userApi";
import { useAppDispatch } from "../../../redux/hooks";

export const useFetchUsers = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchUsers({ page: 1 }));
  }, [dispatch]);
};
