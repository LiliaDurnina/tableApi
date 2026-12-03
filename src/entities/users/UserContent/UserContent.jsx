import { SearchPanel } from "../../../features/SearchPanel";
import { TableContent } from "../TableContent";

export const UsersContent = () => {
  /* const nameStore2 = createStore(88);
  console.log("-----------");
  console.log(nameStore);
  
  nameStore.on(changeNameEvent, (state, payload) => state + payload);
  nameStore2.on(changeNameEvent, (state, payload) => payload);
  console.log("ChangeNAmeEvent");
  changeNameEvent(6);
  console.log(useStore(nameStore2));
  console.log(useStore(nameStore)); */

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
