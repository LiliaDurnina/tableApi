import { useAppSelector } from "../../../../redux/hooks";
import { useStore } from "../../../../shared/customStore";
import { filteredUsers } from "../../../../shared/utils";
import { nameStore } from "../../model";
import { UserBody } from "../UserBody";
import cls from "./UserTable.module.css";

export const UserTable = () => {
  //сделать универс.констрккции для (state) => state.users
  const { users } = useAppSelector((state) => state.users);

  const filterName = useStore(nameStore);

  const showVisibleUsers = filteredUsers(users, filterName);
  if (users.length === 0) {
    return <div>Соотвествий не найдено</div>;
  }
  return (
    <table className={cls.table}>
      <thead className={cls.thead}>
        <tr>
          <th>name</th>
          <th>picture</th>
          <th>city</th>
          <th>location</th>
          <th>email</th>
          <th>phone</th>
          <th>registered date</th>
        </tr>
      </thead>
      <tbody>{<UserBody users={showVisibleUsers} />}</tbody>
    </table>
  );
};
