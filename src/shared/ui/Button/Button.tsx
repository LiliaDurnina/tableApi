import "react";
import type { MouseEventHandler, ReactNode } from "react";
import classes from "./Button.module.css";

type ButtonProps = {
  onClick: MouseEventHandler<HTMLButtonElement>;
  isActive?: boolean;
  isDisabled?: boolean;
  children: ReactNode;
};

export const Button = ({ onClick, isActive = true, isDisabled = false, children = "button" }: ButtonProps) => {
  return (
    /*   <button className={isPrimary ? classes.pramary : classes.btn}> Button </button> */
    <button className={`${classes.btn} ${isActive ? classes.active : ""}`} onClick={onClick} disabled={isDisabled}>
      {children}
    </button>
  );
};
