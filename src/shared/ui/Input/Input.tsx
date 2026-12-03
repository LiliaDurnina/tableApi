type InputProps = {
  type: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
};
export const Input = ({ type, value = "", onChange, placeholder = "" }: InputProps) => {
  return <input type={type} placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} />;
};
