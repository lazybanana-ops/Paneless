import type { ComponentProps } from "react";
import {
  Button as MaterialButton,
  type ButtonProps,
} from "@material-tailwind/react/components/Button";
import {
  Card as MaterialCard,
  type CardProps,
} from "@material-tailwind/react/components/Card";
import type { CheckboxProps } from "@material-tailwind/react/components/Checkbox";

// Material Tailwind 2's generated Pick declarations make removed React DOM props
// required. Use its original prop interfaces without forwarding obsolete events.
export function Button(props: ButtonProps) {
  return (
    <MaterialButton {...(props as ComponentProps<typeof MaterialButton>)} />
  );
}
export function Card(props: CardProps) {
  return <MaterialCard {...(props as ComponentProps<typeof MaterialCard>)} />;
}
export function Checkbox({
  id,
  checked,
  disabled,
  onChange,
  label,
  className,
  containerProps,
  labelProps,
}: CheckboxProps) {
  return (
    <label className="native-check-row" htmlFor={id}>
      <span className={containerProps?.className}>
        <input
          type="checkbox"
          id={id}
          checked={checked}
          disabled={disabled}
          onChange={onChange}
          className={className}
        />
      </span>
      <span className={labelProps?.className}>{label}</span>
    </label>
  );
}
