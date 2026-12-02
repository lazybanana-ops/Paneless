import type { ComponentProps } from "react";
import {
  Button as MaterialButton,
  type ButtonProps,
} from "@material-tailwind/react/components/Button";
import {
  Card as MaterialCard,
  type CardProps,
} from "@material-tailwind/react/components/Card";
import {
  Checkbox as MaterialCheckbox,
  type CheckboxProps,
} from "@material-tailwind/react/components/Checkbox";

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
export function Checkbox(props: CheckboxProps) {
  return (
    <MaterialCheckbox {...(props as ComponentProps<typeof MaterialCheckbox>)} />
  );
}
