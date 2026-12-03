import "react";

import { nameStore } from "../../entities/users/model";
import { useStore } from "../../shared/customStore";

export const SearchLabel = () => {
  const name = useStore(nameStore);

  return <div>Поиск по {name}</div>;
};
