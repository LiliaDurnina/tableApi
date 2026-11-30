import "react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { LoadMoreButton } from "../../../features/LoadMoreButton";
import { SearchLabel } from "../../../features/SearchLabel";
import { fetchUsers } from "../../../redux/api/userApi";
import { UserTable } from "../uiTable/UserTable";

export const TableContent = () => {
  console.log("TableContent render888", "5");
  const dispatch = useDispatch();
  //кастомный хук под загрузку
  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const { loading, error, users } = useSelector((state) => state.users);

  console.log("----------------", loading, error);

  /* const { isLoading, isError } = useUsersState(); */
  if (loading && users.length == 0) {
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
