import "react";
import { useSelector } from "react-redux";

export const SearchLabel = () => {
  const { filterName } = useSelector((state) => state.filter);
  console.log("SearchLabel render");
  return <div>Поиск по {filterName}</div>;
};
