import "react";
import { memo } from "react";
import { Button } from "../../shared/ui/Button";

type ButtonClearProps = {
  handleClear: () => void;
};
export const ButtonClear = memo(function ButtonClear({ handleClear }: ButtonClearProps) {
  return <Button onClick={handleClear}>Очистить</Button>;
});
