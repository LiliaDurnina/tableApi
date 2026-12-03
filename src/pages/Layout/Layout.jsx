import { UsersContent } from "../../entities/users/UserContent";
import cls from "../Layout/Layout.module.css";

export const Layout = () => {
  return (
    <div className={cls.layoutWrapper}>
      <UsersContent />
    </div>
  );
};
