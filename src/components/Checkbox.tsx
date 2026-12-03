import type { ChangeEventHandler, ReactNode } from "react";

type CheckboxProps = {
  id: string;
  checked: boolean;
  disabled?: boolean;
  onChange: ChangeEventHandler<HTMLInputElement>;
  label: ReactNode;
};

export function Checkbox({
  id,
  checked,
  disabled,
  onChange,
  label,
}: CheckboxProps) {
  return (
    <label className="native-check-row" htmlFor={id}>
      <span className="flow-check-container">
        <input
          type="checkbox"
          id={id}
          checked={checked}
          disabled={disabled}
          onChange={onChange}
          className="flow-checkbox"
        />
      </span>
      <span className="flow-check-label">{label}</span>
    </label>
  );
}
