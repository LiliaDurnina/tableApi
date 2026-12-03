import "react";
import { fetchUsers } from "../../redux/api/userApi";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { selectPageState } from "../../redux/selectors";
import { Button } from "../../shared/ui/Button";

export const LoadMoreButton = () => {
  const { page } = useAppSelector(selectPageState);
  const dispatch = useAppDispatch();

  return <Button onClick={() => dispatch(fetchUsers({ page }))}> Загрузить ещё </Button>;
};
