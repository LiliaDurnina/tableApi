import "react";
import { useRef, useState } from "react";
import type { User } from "../../../../types";
import cls from "./UserToolTip.module.css";

export const UserToolTip = ({ person }: { person: User }) => {
  const [isToolTip, setToolTip] = useState(false);
  const refSetTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  //console.log(users);

  function onMouseEnterHandler() {
    refSetTimeout.current = setTimeout(() => {
      setToolTip(true);
    }, 750);
  }

  function onMouseLeaveHandler() {
    if (refSetTimeout.current !== null) {
      clearTimeout(refSetTimeout.current);
    }
    refSetTimeout.current = null;
    setToolTip(false);
  }

  return (
    <td className={cls.cell} onMouseEnter={onMouseEnterHandler} onMouseLeave={onMouseLeaveHandler}>
      <img src={person.picture.thumbnail} alt="picture" />
      <div className={`${cls.toolTip} ${isToolTip ? cls.visible : ""} `}>
        {isToolTip && <img src={person.picture.large} alt="picture" />}
      </div>
    </td>
  );
};
