import "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers } from "../../redux/api/userApi";
import { Button } from "../../shared/ui/Button";

export const LoadMoreButton = () => {
  console.log("LoadMoreButton render");
  const { page } = useSelector((state) => state.page);
  const dispatch = useDispatch();

  return <Button onClick={() => dispatch(fetchUsers({ page }))}> Загрузить ещё </Button>;
};
