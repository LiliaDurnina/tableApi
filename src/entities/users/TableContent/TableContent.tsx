import { LoadMoreButton } from "../../../features/LoadMoreButton";
import { SearchLabel } from "../../../features/SearchLabel";
import { useAppSelector } from "../../../redux/hooks";
import { useFetchUsers } from "../hooks";
import { UserTable } from "../uiTable/UserTable";

export const TableContent = () => {
  //кастомный хук под загрузку
  useFetchUsers();

  const { loading, error, users } = useAppSelector((state) => state.users);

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
