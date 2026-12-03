import "react";

import { nameStore } from "../../entities/users/model";
import { useStore } from "../../shared/customStore";

export const SearchLabel = () => {
  const name = useStore(nameStore);
  /*  const { filterName } = useSelector((state) => state.filter); */
  console.log("SearchLabel render");
  return <div>Поиск по {name}</div>;
};
