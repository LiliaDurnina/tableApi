import { SearchPanel } from "../../../features/SearchPanel";
import { TableContent } from "../TableContent";

export const UsersContent = () => {
  return (
    <>
      <SearchPanel />
      <TableContent />
    </>
  );
};

{
  /* <div>Поиск по {showUserName}</div>
      <UserTable users={showVisibleUsers} />
      <LoadMoreButton /> */
}
