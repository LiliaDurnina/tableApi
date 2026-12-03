import { useEffect } from "react";
import { LoadMoreButton } from "../../../features/LoadMoreButton";
import { SearchLabel } from "../../../features/SearchLabel";
import { fetchUsers } from "../../../redux/api/userApi";
import { useAppDispatch, useAppSelector } from "../../../redux/hooks";
import { UserTable } from "../uiTable/UserTable";

export const TableContent = () => {
  const dispatch = useAppDispatch();
  //кастомный хук под загрузку
  useEffect(() => {
    dispatch(fetchUsers({ page: 1 }));
  }, [dispatch]);

  const { loading, error, users } = useAppSelector((state) => state.users);

  /* const { isLoading, isError } = useUsersState(); */
  if (loading && users.length === 0) {
    return <div>Загрузка...</div>;
  }
  if (error !== null) {
    return <div>Не можем подключиться к серверу</div>;
  }

  return (
    <>
      <SearchLabel />
      <br></br>
      <UserTable />
      <br></br>
      <LoadMoreButton></LoadMoreButton>
    </>
  );
};
